import { useState } from 'react';
import { Calendar, DollarSign, Edit, Trash2, User, MapPin, Mic, FileText, Type, Repeat, StickyNote } from 'lucide-react';
import { Project } from '../App';
import { EditProjectDialog } from './EditProjectDialog';

interface ProjectCardProps {
  project: Project;
  onUpdate: (project: Project) => void;
  onDelete: (projectId: string) => void;
}

const statusColors = {
  '受理': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  '進行': 'bg-green-100 text-green-700 border-green-200',
  '完了': 'bg-blue-100 text-blue-700 border-blue-200',
  '取消': 'bg-gray-100 text-gray-700 border-gray-200'
};

const categoryColors = {
  '商用': 'bg-blue-100 text-blue-700',
  '商用(成人)': 'bg-pink-100 text-pink-700',
  '個人': 'bg-green-100 text-green-700',
  '無料公開': 'bg-purple-100 text-purple-700',
  'その他': 'bg-gray-100 text-gray-700'
};

export function ProjectCard({ project, onUpdate, onDelete }: ProjectCardProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleDelete = () => {
    if (window.confirm(`「${project.title}」を削除してもよろしいですか?`)) {
      onDelete(project.id);
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-gray-900">{project.title}</h4>
              <span className={`px-2 py-0.5 text-xs font-medium rounded border ${statusColors[project.status]}`}>
                {project.status}
              </span>
              <span className={`px-2 py-0.5 text-xs font-medium rounded ${categoryColors[project.category]}`}>
                {project.category}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-2">{project.content}</p>
            {project.memo && (
              <div className="flex items-start gap-1.5 text-xs text-gray-500 bg-yellow-50 p-2 rounded">
                <StickyNote className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <span>{project.memo}</span>
              </div>
            )}
          </div>
          <div className="flex gap-1 ml-3">
            <button
              onClick={() => setIsEditDialogOpen(true)}
              className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center text-gray-600">
            <FileText className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
            <span className="truncate">{project.voiceQuality}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <DollarSign className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
            <span className="font-medium">¥{project.budget.toLocaleString()}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Calendar className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
            <span>納期: {project.deadline}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Calendar className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
            <span>依頼: {project.receivedDate}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <User className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
            <span className="truncate">{project.assignedName}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <MapPin className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
            <span className="truncate">{project.location}{project.locationMemo && `: ${project.locationMemo}`}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Mic className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
            <span className="truncate">{project.micType}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Type className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
            <span>{project.characterCount.toLocaleString()}文字</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100 text-xs flex-wrap">
          {project.options.length > 0 ? (
            project.options.map((option, index) => (
              <span key={index} className="px-2 py-1 rounded bg-green-50 text-green-700">
                {option}
              </span>
            ))
          ) : (
            <span className="px-2 py-1 rounded bg-gray-50 text-gray-500">
              オプションなし
            </span>
          )}
          <span className={`px-2 py-1 rounded ${project.hasRetake ? 'bg-orange-50 text-orange-700' : 'bg-gray-50 text-gray-500'}`}>
            <Repeat className="w-3 h-3 inline mr-1" />
            リテイク: {project.hasRetake ? 'あり' : 'なし'}
          </span>
          {project.additionalAmount > 0 && (
            <span className="px-2 py-1 rounded bg-blue-50 text-blue-700 font-medium">
              上乗せ: +¥{project.additionalAmount.toLocaleString()}
            </span>
          )}
        </div>
      </div>

      <EditProjectDialog
        project={project}
        isOpen={isEditDialogOpen}
        onClose={() => setIsEditDialogOpen(false)}
        onUpdate={onUpdate}
      />
    </>
  );
}
