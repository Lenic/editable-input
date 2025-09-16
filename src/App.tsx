import { useState } from 'react';
import { EditableInput } from './EditableInput';

export default function Page() {
  const [name, setName] = useState('');

  return (
    <div className="p-6 space-y-4">
      <EditableInput
        value={name}
        onChange={setName}
        placeholder="请输入你的名字"
      />

      <button onClick={() => alert(`当前输入：${name}`)}>提交</button>
    </div>
  );
}
