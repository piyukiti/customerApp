import { useState } from 'react';
import { Building2, Globe, Calendar, Edit, Trash2, Plus } from 'lucide-react';
import { Customer, Project } from '../App';
import { ProjectCard } from './ProjectCard';
import { AddProjectDialog } from './AddProjectDialog';
import { EditCustomerDialog } from './EditCustomerDialog';

interface CustomerDetailProps {
  customer: Customer;
  projects: Project[];
  onUpdateCustomer: (customer: Customer) => void;
  onDeleteCustomer: (customerId: string) => void;
  onAddProject: (project: Omit<Project, 'id'>) => void;
  onUpdateProject: (project: Project) => void;
  onDeleteProject: (projectId: string) => void;
}

export function CustomerDetail({
  customer,
  projects,
  onUpdateCustomer,
  onDeleteCustomer,
  onAddProject,
  onUpdateProject,
  onDeleteProject
}: CustomerDetailProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddProjectDialogOpen, setIsAddProjectDialogOpen] = useState(false);

  const handleDelete = () => {
    if (window.confirm(`${customer.name}を削除してもよろしいですか？関連する案件もすべて削除されます。`)) {
      onDeleteCustomer(customer.id);
    }
  };

  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const activeProjects = projects.filter(p => p.status === '進行').length;

  return (
    <div className="p-6">
      {/* 顧客情報ヘッダー */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{customer.name}</h2>
            <div className="flex items-center gap-6 text-sm flex-wrap">
              <div className="flex items-center text-gray-600">
                <Building2 className="w-3.5 h-3.5 mr-1.5" />
                <span>{customer.company}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Globe className="w-3.5 h-3.5 mr-1.5" />
                <a href={customer.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  {customer.website}
                </a>
              </div>
              <div className="flex items-center text-gray-600">
                <Calendar className="w-3.5 h-3.5 mr-1.5" />
                <span>登録: {customer.createdAt}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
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

        <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-gray-200">
          <div className="text-center">
            <div className="text-xl font-bold text-gray-900">{projects.length}</div>
            <div className="text-xs text-gray-500">総案件数</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-green-600">{activeProjects}</div>
            <div className="text-xs text-gray-500">進行中</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-blue-600">
              ¥{totalBudget.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">総予算</div>
          </div>
        </div>
      </div>

      {/* 案件リスト */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-gray-900">案件一覧</h3>
        <button
          onClick={() => setIsAddProjectDialogOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>新規案件</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <p className="text-gray-400 mb-3 text-sm">案件がまだありません</p>
          <button
            onClick={() => setIsAddProjectDialogOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            最初の案件を追加
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onUpdate={onUpdateProject}
              onDelete={onDeleteProject}
            />
          ))}
        </div>
      )}

      <EditCustomerDialog
        customer={customer}
        isOpen={isEditDialogOpen}
        onClose={() => setIsEditDialogOpen(false)}
        onUpdate={onUpdateCustomer}
      />

      <AddProjectDialog
        customerId={customer.id}
        isOpen={isAddProjectDialogOpen}
        onClose={() => setIsAddProjectDialogOpen(false)}
        onAdd={onAddProject}
      />
    </div>
  );
}
