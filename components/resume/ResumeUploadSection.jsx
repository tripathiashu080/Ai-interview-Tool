import ResumeDropzone from "./ResumeDropzone";
import JobDescription from "./JobDescription";

export default function ResumeUploadSection({
  file,
  fileInputRef,
  jobDescription,
  setJobDescription,
  dragActive,
  handleInputChange,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  removeFile,
  formatFileSize,
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">

      <ResumeDropzone
        file={file}
        fileInputRef={fileInputRef}
        dragActive={dragActive}
        handleInputChange={
          handleInputChange
        }
        handleDragOver={
          handleDragOver
        }
        handleDragLeave={
          handleDragLeave
        }
        handleDrop={handleDrop}
        removeFile={removeFile}
        formatFileSize={
          formatFileSize
        }
      />

      <JobDescription
        value={jobDescription}
        onChange={setJobDescription}
      />

    </div>
  );
}