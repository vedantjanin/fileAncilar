import NoteItem from './Noteitem';

const NotesList = ({ notes, onDelete }) => {
  if (!notes.length) {
    return <p className="text-gray-500">No notes for this file.</p>;
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Notes</h2>
      <ul className="space-y-2">
        {notes.map((note, i) => (
          <NoteItem
            key={i}
            note={note}
            index={i}
            onDelete={() => onDelete(i)}
          />
        ))}
      </ul>
    </div>
  );
};

export default NotesList;

components/NoteItem.jsx
const NoteItem = ({ note, index, onDelete }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(`${note.title}\n${note.content || ''}`);
    alert('Note copied!');
  };

  const handleView = () => {
    alert(`Title: ${note.title}\n\n${note.content || '(No content)'}`);
  };

  return (
    <li className="border p-3 rounded bg-gray-50 flex justify-between items-start">
      <div>
        <h3 className="font-bold">{note.title}</h3>
        {note.content && <p className="text-sm text-gray-700">{note.content}</p>}
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleView}
          className="text-blue-500 hover:underline text-sm"
        >
          View
        </button>
        <button
          onClick={handleCopy}
          className="text-green-500 hover:underline text-sm"
        >
          Copy
        </button>
        <button
          onClick={onDelete}
          className="text-red-500 hover:underline text-sm"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default NoteItem;