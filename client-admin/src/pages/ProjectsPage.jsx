import ProjectForm from '../components/ProjectForm.jsx';
import ProjectList from '../components/ProjectList.jsx';

export default function ProjectsPage(props) {
  return (
    <>
      <section className="panel">
        <p className="eyebrow">{props.editId ? 'UPDATE WORK' : 'PUBLISH WORK'}</p>
        <h2>{props.editId ? 'Edit project' : 'New project'}</h2>
        <ProjectForm
          draft={props.draft}
          setDraft={props.setDraft}
          editId={props.editId}
          busy={props.busy}
          onSave={props.saveProject}
          onPolish={props.polishDescription}
          onUploadImages={props.uploadImages}
          onRemoveImage={props.removeProjectImage}
          onCancel={props.resetDraft}
        />
      </section>
      <ProjectList projects={props.projects} onEdit={props.startEdit} onDelete={props.removeProject} />
    </>
  );
}
