import { useState, useEffect } from 'react';
import { Plus, Search, Download, Upload } from 'lucide-react';
import { CustomerList } from './components/CustomerList';
import { CustomerDetail } from './components/CustomerDetail';
import { AddCustomerDialog } from './components/AddCustomerDialog';

export interface Customer {
  id: string;
  name: string;
  company: string;
  website: string;
  phone: string;
  createdAt: string;
}

export interface Project {
  id: string;
  customerId: string;
  title: string;
  status: '受理' | '進行' | '完了' | '取消';
  content: string;
  category: '商用' | '商用(成人)' | '個人' | '無料公開' | 'その他';
  voiceQuality: string;
  budget: number;
  deadline: string;
  assignedName: string;
  location: 'iikoe' | 'メール' | 'Twitter' | 'HP' | 'その他';
  locationMemo?: string;
  micType: 'モノラル' | 'バイノーラル(ソフト)' | 'バイノーラル(TC)';
  options: string[];
  characterCount: number;
  additionalAmount: number;
  hasRetake: boolean;
  memo: string;
  receivedDate: string;
}

const initialCustomers: Customer[] = [
  {
    id: '1',
    name: '田中太郎',
    company: '株式会社ABC',
    website: 'https://abc-company.co.jp',
    phone: '03-1234-5678',
    createdAt: '2026-01-15'
  },
  {
    id: '2',
    name: '佐藤花子',
    company: '株式会社XYZ',
    website: 'https://xyz-corp.co.jp',
    phone: '03-9876-5432',
    createdAt: '2026-02-20'
  },
  {
    id: '3',
    name: '鈴木一郎',
    company: '鈴木商事',
    website: 'https://suzuki-trade.co.jp',
    phone: '03-5555-1111',
    createdAt: '2026-03-10'
  }
];

const initialProjects: Project[] = [
  {
    id: '1',
    customerId: '1',
    title: 'アニメキャラクターボイス収録',
    status: '進行',
    content: '新作アニメのメインキャラクター役のボイス収録',
    category: '商用',
    voiceQuality: '明るく元気な声',
    budget: 150000,
    deadline: '2026-05-15',
    assignedName: '山田花子',
    location: 'iikoe',
    micType: 'バイノーラル(ソフト)',
    options: ['ノイズカット', '台本制作'],
    characterCount: 5000,
    additionalAmount: 20000,
    hasRetake: true,
    memo: 'クライアント指定のスタジオで収録。リテイク対応2回まで含む。',
    receivedDate: '2026-04-10'
  },
  {
    id: '2',
    customerId: '1',
    title: '企業VP ナレーション',
    status: '受理',
    content: '企業紹介映像のナレーション収録',
    category: '商用',
    voiceQuality: '落ち着いた大人の声',
    budget: 80000,
    deadline: '2026-06-30',
    assignedName: '佐藤太郎',
    location: 'メール',
    micType: 'モノラル',
    options: [],
    characterCount: 2000,
    additionalAmount: 0,
    hasRetake: false,
    memo: '',
    receivedDate: '2026-04-20'
  },
  {
    id: '3',
    customerId: '2',
    title: 'ゲームキャラクターボイス',
    status: '進行',
    content: 'スマホゲームのキャラクターボイス収録（戦闘ボイス含む）',
    category: '商用(成人)',
    voiceQuality: 'クールで知的な声',
    budget: 200000,
    deadline: '2026-05-20',
    assignedName: '鈴木美咲',
    location: 'Twitter',
    micType: 'バイノーラル(TC)',
    options: ['ノイズカット', '喉負担'],
    characterCount: 8000,
    additionalAmount: 50000,
    hasRetake: true,
    memo: '長時間収録のため喉のケアが必要',
    receivedDate: '2026-03-15'
  },
  {
    id: '4',
    customerId: '3',
    title: 'YouTube 動画ナレーション',
    status: '完了',
    content: '教育系YouTube動画のナレーション',
    category: '個人',
    voiceQuality: '親しみやすい声',
    budget: 30000,
    deadline: '2026-04-10',
    assignedName: '田中一郎',
    location: 'HP',
    micType: 'モノラル',
    options: ['台本校正'],
    characterCount: 1500,
    additionalAmount: 0,
    hasRetake: false,
    memo: '個人クリエイター向け。台本の誤字脱字修正も対応。',
    receivedDate: '2026-03-05'
  }
];

const STORAGE_KEY_CUSTOMERS = 'voice_management_customers';
const STORAGE_KEY_PROJECTS = 'voice_management_projects';

export default function App() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // 初回起動時にLocalStorageからデータを読み込む
  useEffect(() => {
    const savedCustomers = localStorage.getItem(STORAGE_KEY_CUSTOMERS);
    const savedProjects = localStorage.getItem(STORAGE_KEY_PROJECTS);

    if (savedCustomers && savedProjects) {
      const parsedCustomers = JSON.parse(savedCustomers);
      const parsedProjects = JSON.parse(savedProjects);
      setCustomers(parsedCustomers);
      setProjects(parsedProjects);
      setSelectedCustomerId(parsedCustomers[0]?.id || null);
    } else {
      // 初回起動時はサンプルデータを使用
      setCustomers(initialCustomers);
      setProjects(initialProjects);
      setSelectedCustomerId(initialCustomers[0]?.id || null);
      localStorage.setItem(STORAGE_KEY_CUSTOMERS, JSON.stringify(initialCustomers));
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(initialProjects));
    }
  }, []);

  // データが変更されたらLocalStorageに保存
  useEffect(() => {
    if (customers.length > 0 || projects.length > 0) {
      localStorage.setItem(STORAGE_KEY_CUSTOMERS, JSON.stringify(customers));
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
    }
  }, [customers, projects]);

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.website.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);
  const customerProjects = projects.filter(p => p.customerId === selectedCustomerId);

  const handleAddCustomer = (customer: Omit<Customer, 'id' | 'createdAt'>) => {
    const newCustomer: Customer = {
      ...customer,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setCustomers([...customers, newCustomer]);
    setSelectedCustomerId(newCustomer.id);
  };

  const handleUpdateCustomer = (updatedCustomer: Customer) => {
    setCustomers(customers.map(c => c.id === updatedCustomer.id ? updatedCustomer : c));
  };

  const handleDeleteCustomer = (customerId: string) => {
    setCustomers(customers.filter(c => c.id !== customerId));
    setProjects(projects.filter(p => p.customerId !== customerId));
    if (selectedCustomerId === customerId) {
      setSelectedCustomerId(customers[0]?.id || null);
    }
  };

  const handleAddProject = (project: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...project,
      id: Date.now().toString()
    };
    setProjects([...projects, newProject]);
  };

  const handleUpdateProject = (updatedProject: Project) => {
    setProjects(projects.map(p => p.id === updatedProject.id ? updatedProject : p));
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects(projects.filter(p => p.id !== projectId));
  };

  // データのエクスポート（バックアップ）
  const handleExportData = () => {
    const data = {
      customers,
      projects,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `voice-management-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // データのインポート（復元）
  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (data.customers && data.projects) {
          if (window.confirm('現在のデータを上書きしますか？この操作は取り消せません。')) {
            setCustomers(data.customers);
            setProjects(data.projects);
            setSelectedCustomerId(data.customers[0]?.id || null);
            localStorage.setItem(STORAGE_KEY_CUSTOMERS, JSON.stringify(data.customers));
            localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(data.projects));
            alert('データを復元しました');
          }
        } else {
          alert('無効なファイル形式です');
        }
      } catch (error) {
        alert('ファイルの読み込みに失敗しました');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div className="size-full flex bg-gray-50">
      {/* サイドバー - 顧客リスト */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-900">顧客管理</h1>
            <div className="flex gap-2">
              <button
                onClick={handleExportData}
                className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                title="データをバックアップ"
              >
                <Download className="w-4 h-4" />
              </button>
              <label className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer" title="データを復元">
                <Upload className="w-4 h-4" />
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportData}
                  className="hidden"
                />
              </label>
              <button
                onClick={() => setIsAddDialogOpen(true)}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="顧客を検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <CustomerList
          customers={filteredCustomers}
          selectedCustomerId={selectedCustomerId}
          onSelectCustomer={setSelectedCustomerId}
          projects={projects}
        />
      </div>

      {/* メインエリア - 顧客詳細と案件 */}
      <div className="flex-1 overflow-auto">
        {selectedCustomer ? (
          <CustomerDetail
            customer={selectedCustomer}
            projects={customerProjects}
            onUpdateCustomer={handleUpdateCustomer}
            onDeleteCustomer={handleDeleteCustomer}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <p className="text-lg mb-2">顧客を選択してください</p>
              <p className="text-sm">左のリストから顧客を選択するか、新規追加してください</p>
            </div>
          </div>
        )}
      </div>

      <AddCustomerDialog
        isOpen={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        onAdd={handleAddCustomer}
      />
    </div>
  );
}
