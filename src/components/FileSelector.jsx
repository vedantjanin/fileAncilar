const FileSelector = ({ selected, setSelected }) => {
  const files = ['File1', 'File2', 'File3'];

  return (
    <div className="mb-4">
      <label className="font-semibold mr-2">Select File:</label>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="border rounded p-1"
      >
        {files.map((f) => (
          <option key={f}>{f}</option>
        ))}
      </select>
    </div>
  );
};

export default FileSelector;