import { useRef } from 'react';
import ReactQuill from 'react-quill-new';

type EditorProps = {
  value: string;
  onChange: (value: string) => void;
  className?: boolean;
};
const EDITOR_MODULES = [
  [{ header: [1, 2, false] }],
  ['bold', 'italic', 'underline', 'strike', 'blockquote'],
  [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
  ['link', 'image'],
  ['clean'],
  [{ color: [] }, { background: [] }],
  [{ align: [] }],
];
function QuillEditor({ onChange, value, className }: EditorProps) {
  const reactQuillRef = useRef<ReactQuill | null>(null);

  const modules = {
    toolbar: {
      container: EDITOR_MODULES,
    },
  };
  return (
    <ReactQuill
      ref={reactQuillRef}
      theme='snow'
      value={value}
      onChange={onChange}
      modules={modules}
      placeholder='Write a description...'
      className={className ? 'custom-quill' : ''}
    />
  );
}

export default QuillEditor;
