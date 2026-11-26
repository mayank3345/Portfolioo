import './ProjectForm.css';

export default function ProjectForm({ draft, setDraft, editId, busy, onSave, onPolish, onUploadImages, onRemoveImage, onCancel }) {
  function update(field, value) {
    setDraft(current => ({ ...current, [field]: value }));
  }

  function updateTitle(title) {
    setDraft(current => ({
      ...current,
      title,
      ...(!editId ? { slug: title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') } : {})
    }));
  }

  return (
    <form className="editor grid grid-cols-1 gap-5 min-[761px]:grid-cols-2" onSubmit={onSave}>
      <label>Title<input required value={draft.title} onChange={event => updateTitle(event.target.value)} /></label>
      <label>Slug<input required value={draft.slug} onChange={event => update('slug', event.target.value)} /></label>
      <label className="wide">Description
        <textarea required rows="5" value={draft.description} onChange={event => update('description', event.target.value)} />
        <button type="button" className="quiet inline" disabled={busy || !draft.description} onClick={onPolish}>✦ Polish description</button>
      </label>
      <label>Tech stack <span className="hint">Comma separated</span>
        <input value={Array.isArray(draft.tech_stack) ? draft.tech_stack.join(', ') : draft.tech_stack} onChange={event => update('tech_stack', event.target.value)} />
      </label>
      <label className="wide project-image-upload">Project images
        <span className="hint">Select multiple images · up to 10 per project · max 4 MB each</span>
        <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple disabled={busy} onChange={event => {
          onUploadImages(event.currentTarget.files);
          event.currentTarget.value = '';
        }} />
      </label>
      {(draft.images || []).length > 0 && <div className="wide project-image-previews">
        {(draft.images || []).map((image, index) => (
          <div className="project-image-preview" key={image.public_id || image.url}>
            <img src={image.url} alt={`Project image ${index + 1}`} />
            {index === 0 && <span className="cover-badge">Cover</span>}
            <button type="button" aria-label={`Remove image ${index + 1}`} title="Remove image" onClick={() => onRemoveImage(index)}>×</button>
          </div>
        ))}
      </div>}
      <label>Live URL<input value={draft.live_url || ''} onChange={event => update('live_url', event.target.value)} /></label>
      <label>GitHub URL<input value={draft.github_url || ''} onChange={event => update('github_url', event.target.value)} /></label>
      <label className="check"><input type="checkbox" checked={Boolean(draft.featured)} onChange={event => update('featured', event.target.checked)} /> Featured project</label>
      <div className="wide form-actions">
        <button disabled={busy}>{busy ? 'Saving…' : editId ? 'Update project' : 'Publish project'}</button>
        {editId && <button type="button" className="quiet" onClick={onCancel}>Cancel edit</button>}
      </div>
    </form>
  );
}
