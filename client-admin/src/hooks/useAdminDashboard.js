import { useCallback, useEffect, useState } from 'react';
import { adminRequest, loginAdmin } from '../services/adminApi.js';
import { normalizeSocialLinks } from '../constants/socialPlatforms.js';

const emptyProfile = { full_name: '', headline: '', bio: '', avatar_url: '', resume_url: '', skills: [], socials: {}, education: [], certifications: [] };
const emptyProject = { title: '', slug: '', description: '', tech_stack: [], image_url: '', image_public_id: '', images: [], live_url: '', github_url: '', featured: false };

export default function useAdminDashboard() {
  const [token, setToken] = useState(() => localStorage.getItem('portfolio_token') || '');
  const [profile, setProfile] = useState(emptyProfile);
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState(emptyProject);
  const [editId, setEditId] = useState(null);
  const [profileSuggestions, setProfileSuggestions] = useState(null);
  const [resumeSuggestions, setResumeSuggestions] = useState(null);
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const [busyMessage, setBusyMessage] = useState('Working…');
  const announce = useCallback((message, type = 'success') => setStatus({ message, type }), []);
  const clearStatus = useCallback(() => setStatus(null), []);

  const request = useCallback(async (path, options) => {
    try {
      return await adminRequest(path, token, options);
    } catch (error) {
      if (error.status === 401) {
        localStorage.removeItem('portfolio_token');
        setToken('');
      }
      throw error;
    }
  }, [token]);

  const load = useCallback(async () => {
    if (!token) return;
    setBusyMessage('Loading dashboard…');
    setBusy(true);
    try {
      const [nextProfile, nextProjects, nextMessages] = await Promise.all([
        request('/profile'), request('/projects'), request('/messages')
      ]);
      setProfile({ ...emptyProfile, ...(nextProfile || {}), socials: normalizeSocialLinks(nextProfile?.socials) });
      setProjects(nextProjects);
      setMessages(nextMessages);
      clearStatus();
    } catch (error) {
      announce(error.message, 'error');
    } finally {
      setBusy(false);
    }
  }, [announce, clearStatus, request, token]);

  useEffect(() => { load(); }, [load]);

  async function login(credentials) {
    setBusyMessage('Signing in…');
    setBusy(true);
    clearStatus();
    try {
      const result = await loginAdmin(credentials);
      localStorage.setItem('portfolio_token', result.token);
      setToken(result.token);
      return true;
    } catch (error) {
      announce(error.message, 'error');
      return false;
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    localStorage.removeItem('portfolio_token');
    setToken('');
    clearStatus();
  }

  async function saveProfile(event) {
    event.preventDefault();
    setBusyMessage('Saving profile…');
    setBusy(true);
    try {
      const normalizedProfile = {
        ...profile,
        skills: (profile.skills || [])
          .filter(skill => skill.name?.trim())
          .map(skill => ({ name: skill.name.trim() })),
        socials: Object.fromEntries(Object.entries(normalizeSocialLinks(profile.socials)).filter(([, url]) => url)),
        education: (profile.education || []).filter(item => item.qualification?.trim() || item.institution?.trim() || item.specialization?.trim()),
        certifications: (profile.certifications || []).filter(item => item.name?.trim())
      };
      const saved = await request('/profile', { method: 'PUT', body: JSON.stringify(normalizedProfile) });
      setProfile({ ...emptyProfile, ...saved });
      announce('Profile saved.');
    } catch (error) {
      announce(error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  function startEdit(project) {
    setEditId(project.id);
    const images = Array.isArray(project.images) && project.images.length
      ? project.images
      : project.image_url ? [{ url: project.image_url, public_id: project.image_public_id || '' }] : [];
    setDraft({ ...project, images, tech_stack: project.tech_stack || [] });
    window.scrollTo(0, 0);
  }

  function resetDraft() {
    setEditId(null);
    setDraft(emptyProject);
  }

  async function saveProject(event) {
    event.preventDefault();
    setBusyMessage(editId ? 'Updating project…' : 'Creating project…');
    setBusy(true);
    try {
      const techStack = Array.isArray(draft.tech_stack)
        ? draft.tech_stack
        : draft.tech_stack.split(',').map(value => value.trim()).filter(Boolean);
      const cover = draft.images?.[0];
      const body = JSON.stringify({
        ...draft,
        tech_stack: techStack,
        image_url: cover?.url || draft.image_url,
        image_public_id: cover?.public_id || draft.image_public_id,
        images: draft.images || []
      });
      await request(editId ? `/projects/${editId}` : '/projects', {
        method: editId ? 'PUT' : 'POST', body
      });
      resetDraft();
      await load();
      announce('Project saved.');
    } catch (error) {
      announce(error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function removeProject(id) {
    setBusyMessage('Deleting project…');
    setBusy(true);
    try {
      await request(`/projects/${id}`, { method: 'DELETE' });
      await load();
      announce('Project deleted.');
    } catch (error) {
      announce(error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function markRead(id) {
    setBusyMessage('Updating message…');
    setBusy(true);
    try {
      await request(`/messages/${id}/read`, { method: 'PATCH' });
      await load();
      announce('Message marked as read.');
    } catch (error) {
      announce(error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function polishDescription() {
    setBusyMessage('Polishing project description…');
    setBusy(true);
    try {
      const result = await request('/ai/enhance', {
        method: 'POST', body: JSON.stringify({ description: draft.description })
      });
      setDraft(current => ({ ...current, description: result.description }));
      announce('Description polished.');
    } catch (error) {
      announce(error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function uploadImages(files) {
    const selectedFiles = Array.from(files || []);
    if (!selectedFiles.length) return;
    if ((draft.images?.length || 0) + selectedFiles.length > 10) {
      announce('A project can have up to 10 images. Remove an image before adding more.', 'error');
      return;
    }
    setBusyMessage(`Uploading ${selectedFiles.length} project image${selectedFiles.length === 1 ? '' : 's'}…`);
    setBusy(true);
    try {
      for (const [index, file] of selectedFiles.entries()) {
        const body = new FormData();
        body.append('file', file);
        const result = await request('/upload', { method: 'POST', body });
        setDraft(current => {
          const images = [...(current.images || []), { url: result.url, public_id: result.public_id }];
          return { ...current, images, image_url: images[0].url, image_public_id: images[0].public_id };
        });
      }
      announce(`${selectedFiles.length} image${selectedFiles.length === 1 ? '' : 's'} uploaded. Save the project to publish them.`);
    } catch (error) {
      announce(error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  function removeProjectImage(index) {
    setDraft(current => {
      const images = (current.images || []).filter((_, imageIndex) => imageIndex !== index);
      return {
        ...current,
        images,
        image_url: images[0]?.url || '',
        image_public_id: images[0]?.public_id || ''
      };
    });
    announce('Image removed from this draft. Save the project to publish the change.', 'info');
  }

  async function uploadProfileAsset(file, assetType) {
    if (!file) return;
    setBusyMessage(assetType === 'resume' ? 'Reading resume and preparing profile details…' : 'Uploading profile photo…');
    setBusy(true);
    try {
      if (assetType === 'resume') {
        const body = new FormData();
        body.append('file', file);
        const result = await request('/ai/profile-from-resume', { method: 'POST', body });
        setProfile(current => ({ ...current, resume_url: result.resume_url }));
        setResumeSuggestions(result.profile);
        announce('Resume uploaded and analyzed. Review the extracted profile details below.');
        return;
      }
      const body = new FormData();
      body.append('file', file);
      const result = await request('/upload/profile-image', { method: 'POST', body });
      setProfile(current => ({ ...current, avatar_url: result.url }));
      announce('Profile image uploaded. Save your profile to publish it.');
    } catch (error) {
      announce(error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function suggestProfile() {
    setBusyMessage('Generating profile suggestions…');
    setBusy(true);
    try {
      const result = await request('/ai/profile-suggestions', {
        method: 'POST',
        body: JSON.stringify({
          full_name: profile.full_name,
          headline: profile.headline,
          bio: profile.bio,
          skills: profile.skills
        })
      });
      setProfileSuggestions(result);
      announce('AI suggestions are ready to review.');
    } catch (error) {
      announce(error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  function applyProfileSuggestions() {
    if (!profileSuggestions) return;
    setProfile(current => ({ ...current, ...profileSuggestions }));
    setProfileSuggestions(null);
    announce('Suggestions added to the profile form. Review and save when ready.', 'info');
  }

  function applyResumeSuggestions() {
    if (!resumeSuggestions) return;
    setProfile(current => ({
      ...current,
      full_name: resumeSuggestions.full_name || current.full_name,
      headline: resumeSuggestions.headline || current.headline,
      bio: resumeSuggestions.bio || current.bio,
      skills: resumeSuggestions.skills?.length ? resumeSuggestions.skills : current.skills,
      socials: Object.keys(resumeSuggestions.socials || {}).length
        ? normalizeSocialLinks({ ...current.socials, ...resumeSuggestions.socials })
        : current.socials,
      education: resumeSuggestions.education?.length ? resumeSuggestions.education : current.education,
      certifications: resumeSuggestions.certifications?.length ? resumeSuggestions.certifications : current.certifications
    }));
    setResumeSuggestions(null);
    announce('Resume details added to the profile. Review them and save when ready.', 'info');
  }

  function discardResumeSuggestions() {
    setResumeSuggestions(null);
    clearStatus();
  }

  return {
    token, profile, setProfile, profileSuggestions, resumeSuggestions, projects, messages, draft, setDraft, editId, status, busyMessage,
    busy, login, logout, load, saveProfile, startEdit, resetDraft, saveProject,
    removeProject, markRead, polishDescription, uploadImages, removeProjectImage, uploadProfileAsset,
    suggestProfile, applyProfileSuggestions, applyResumeSuggestions, discardResumeSuggestions,
    clearStatus
  };
}
