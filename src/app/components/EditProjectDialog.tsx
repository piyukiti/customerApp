import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Project } from '../App';

interface EditProjectDialogProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (project: Project) => void;
}

const AVAILABLE_OPTIONS = ['ノイズカット', '台本制作', '台本校正', '喉負担'];

export function EditProjectDialog({ project, isOpen, onClose, onUpdate }: EditProjectDialogProps) {
  const [formData, setFormData] = useState({
    title: project.title,
    status: project.status,
    content: project.content,
    category: project.category,
    voiceQuality: project.voiceQuality,
    budget: project.budget.toString(),
    deadline: project.deadline,
    assignedName: project.assignedName,
    location: project.location,
    locationMemo: project.locationMemo || '',
    micType: project.micType,
    options: project.options,
    characterCount: project.characterCount.toString(),
    additionalAmount: project.additionalAmount.toString(),
    hasRetake: project.hasRetake,
    memo: project.memo
  });

  useEffect(() => {
    setFormData({
      title: project.title,
      status: project.status,
      content: project.content,
      category: project.category,
      voiceQuality: project.voiceQuality,
      budget: project.budget.toString(),
      deadline: project.deadline,
      assignedName: project.assignedName,
      location: project.location,
      locationMemo: project.locationMemo || '',
      micType: project.micType,
      options: project.options,
      characterCount: project.characterCount.toString(),
      additionalAmount: project.additionalAmount.toString(),
      hasRetake: project.hasRetake,
      memo: project.memo
    });
  }, [project]);

  const handleOptionToggle = (option: string) => {
    setFormData(prev => ({
      ...prev,
      options: prev.options.includes(option)
        ? prev.options.filter(o => o !== option)
        : [...prev.options, option]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      ...project,
      title: formData.title,
      status: formData.status,
      content: formData.content,
      category: formData.category,
      voiceQuality: formData.voiceQuality,
      budget: Number(formData.budget),
      deadline: formData.deadline,
      assignedName: formData.assignedName,
      location: formData.location,
      locationMemo: formData.location === 'その他' ? formData.locationMemo : undefined,
      micType: formData.micType,
      options: formData.options,
      characterCount: Number(formData.characterCount),
      additionalAmount: Number(formData.additionalAmount || 0),
      hasRetake: formData.hasRetake,
      memo: formData.memo
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-lg font-bold text-gray-900">案件情報編集</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                タイトル <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ステータス <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as Project['status'] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="受理">受理</option>
                <option value="進行">進行</option>
                <option value="完了">完了</option>
                <option value="取消">取消</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              内容
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                カテゴリー
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as Project['category'] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="商用">商用</option>
                <option value="商用(成人)">商用(成人)</option>
                <option value="個人">個人</option>
                <option value="無料公開">無料公開</option>
                <option value="その他">その他</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                声質
              </label>
              <input
                type="text"
                value={formData.voiceQuality}
                onChange={(e) => setFormData({ ...formData, voiceQuality: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                予算 (円) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                min="0"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                納期
              </label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              請け負った名義 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.assignedName}
              onChange={(e) => setFormData({ ...formData, assignedName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              取引場所
            </label>
            <select
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value as Project['location'], locationMemo: '' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="iikoe">iikoe</option>
              <option value="メール">メール</option>
              <option value="Twitter">Twitter</option>
              <option value="HP">HP</option>
              <option value="その他">その他</option>
            </select>
          </div>

          {formData.location === 'その他' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                取引場所メモ
              </label>
              <input
                type="text"
                value={formData.locationMemo}
                onChange={(e) => setFormData({ ...formData, locationMemo: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="具体的な取引場所を入力"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              マイクの種類
            </label>
            <select
              value={formData.micType}
              onChange={(e) => setFormData({ ...formData, micType: e.target.value as Project['micType'] })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="モノラル">モノラル</option>
              <option value="バイノーラル(ソフト)">バイノーラル(ソフト)</option>
              <option value="バイノーラル(TC)">バイノーラル(TC)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              オプション
            </label>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleOptionToggle(option)}
                  className={`px-3 py-1.5 rounded-lg border text-sm transition-colors ${
                    formData.options.includes(option)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                文字数 <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                min="0"
                value={formData.characterCount}
                onChange={(e) => setFormData({ ...formData, characterCount: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                上乗せ金額 (円)
              </label>
              <input
                type="number"
                min="0"
                value={formData.additionalAmount}
                onChange={(e) => setFormData({ ...formData, additionalAmount: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              メモ
            </label>
            <textarea
              value={formData.memo}
              onChange={(e) => setFormData({ ...formData, memo: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none text-sm"
              placeholder="案件に関するメモや特記事項"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.hasRetake}
                onChange={(e) => setFormData({ ...formData, hasRetake: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">リテイクあり</span>
            </label>
          </div>

          <div className="flex gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              更新
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
