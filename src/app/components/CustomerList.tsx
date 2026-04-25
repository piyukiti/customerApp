import { Globe, User } from 'lucide-react';
import { Customer, Project } from '../App';

interface CustomerListProps {
  customers: Customer[];
  selectedCustomerId: string | null;
  onSelectCustomer: (customerId: string) => void;
  projects: Project[];
}

export function CustomerList({ customers, selectedCustomerId, onSelectCustomer, projects }: CustomerListProps) {
  const getProjectCount = (customerId: string) => {
    return projects.filter(p => p.customerId === customerId).length;
  };

  const getActiveProjectCount = (customerId: string) => {
    return projects.filter(p => p.customerId === customerId && p.status === '進行').length;
  };

  const getAssignedNames = (customerId: string) => {
    const customerProjects = projects.filter(p => p.customerId === customerId);
    const names = [...new Set(customerProjects.map(p => p.assignedName))];
    return names;
  };

  const getLatestReceivedDate = (customerId: string) => {
    const customerProjects = projects.filter(p => p.customerId === customerId);
    if (customerProjects.length === 0) return null;
    const dates = customerProjects.map(p => new Date(p.receivedDate));
    const latestDate = new Date(Math.max(...dates.map(d => d.getTime())));
    return latestDate.toISOString().split('T')[0];
  };

  const getTotalProjectStats = () => {
    const commercial = projects.filter(p => p.category === '商用' || p.category === '商用(成人)').length;
    const personal = projects.filter(p => p.category === '個人').length;
    const freePublic = projects.filter(p => p.category === '無料公開').length;
    const other = projects.filter(p => p.category === 'その他').length;
    const total = projects.length;

    return { commercial, personal, freePublic, other, total };
  };

  const stats = getTotalProjectStats();

  return (
    <div className="flex-1 overflow-y-auto flex flex-col">
      {/* 総案件数統計 */}
      <div className="p-3 bg-gray-50 border-b border-gray-200">
        <div className="text-xs font-medium text-gray-700 mb-2">総案件数</div>
        <div className="flex items-center gap-2 text-xs mb-2 flex-wrap">
          <span className="text-gray-600">商用: <span className="font-medium text-gray-900">{stats.commercial}</span></span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600">個人: <span className="font-medium text-gray-900">{stats.personal}</span></span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600">無料公開: <span className="font-medium text-gray-900">{stats.freePublic}</span></span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600">その他: <span className="font-medium text-gray-900">{stats.other}</span></span>
        </div>
        <div className="text-sm font-semibold text-gray-900 bg-white px-3 py-1.5 rounded border border-gray-200">
          案件総数: <span className="text-blue-600">{stats.total}</span>件
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {customers.length === 0 ? (
          <div className="p-4 text-center text-gray-400">
            <p>顧客が見つかりません</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {customers.map((customer) => {
              const projectCount = getProjectCount(customer.id);
              const activeCount = getActiveProjectCount(customer.id);
              const assignedNames = getAssignedNames(customer.id);
              const latestDate = getLatestReceivedDate(customer.id);
              const isSelected = customer.id === selectedCustomerId;

              return (
                <button
                  key={customer.id}
                  onClick={() => onSelectCustomer(customer.id)}
                  className={`w-full p-3 text-left transition-colors ${
                    isSelected
                      ? 'bg-blue-50 border-l-4 border-blue-600'
                      : 'hover:bg-gray-50 border-l-4 border-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate mb-1">{customer.name}</h3>
                      <div className="space-y-1">
                        {assignedNames.length > 0 && (
                          <div className="flex items-center gap-1 text-xs text-gray-600">
                            <User className="w-3 h-3 flex-shrink-0" />
                            <span className="truncate">{assignedNames.join(', ')}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <Globe className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{customer.website.replace('https://', '')}</span>
                        </div>
                      </div>
                    </div>
                    {activeCount > 0 && (
                      <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-green-100 text-green-700 rounded-full whitespace-nowrap">
                        進行 {activeCount}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <div className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">
                      案件 {projectCount}件
                    </div>
                    {latestDate && (
                      <div className="px-2 py-1 bg-blue-50 rounded text-xs font-medium text-blue-700">
                        最新: {latestDate}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
