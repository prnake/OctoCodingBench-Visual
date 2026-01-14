'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

type CheckItem = {
  check_id: string
  description: string
  check_type: string
}

type ChecklistCategory = {
  description: string
  checks: CheckItem[]
}

type Checklist = {
  [key: string]: ChecklistCategory
}

type Instance = {
  instance_id: string
  user_query: string[]
  system_prompt: string
  category: string
  image: string
  workspace_abs_path: string
  scaffold: {
    name: string
    version: string
  }
  checklist: Checklist
}

export default function Home() {
  const [instances, setInstances] = useState<Instance[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedInstance, setSelectedInstance] = useState<Instance | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const hasInitialized = useRef(false)

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setInstances(data)
        if (data.length > 0 && !hasInitialized.current) {
          setSelectedInstance(data[0])
          hasInitialized.current = true
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load data:', err)
        setLoading(false)
      })
  }, [])

  const categories = useMemo(() => {
    const cats = new Set(instances.map(i => i.category))
    return ['all', ...Array.from(cats).sort()]
  }, [instances])

  const filteredInstances = useMemo(() => {
    return instances.filter(instance => {
      const matchesSearch = searchQuery === '' ||
        instance.instance_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        instance.user_query.some(q => q.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesCategory = selectedCategory === 'all' || instance.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [instances, searchQuery, selectedCategory])

  const stats = useMemo(() => {
    const totalChecks = instances.reduce((sum, i) => {
      return sum + Object.values(i.checklist).reduce((s, cat) => s + cat.checks.length, 0)
    }, 0)
    return {
      totalInstances: instances.length,
      totalChecks,
      categories: categories.length - 1,
    }
  }, [instances, categories.length])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                OctoCodingBench
              </span>
              <span className="text-xl font-normal text-slate-400">Visual</span>
            </h1>
            <p className="text-slate-400">Interactive visualization of coding benchmark data</p>
          </div>
          <a
            href="https://github.com/prnake/OctoCodingBench-Visual"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </header>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent mb-4"></div>
              <p className="text-slate-400">Loading benchmark data...</p>
            </div>
          </div>
        ) : (
          <>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Instances" value={stats.totalInstances} color="cyan" />
          <StatCard label="Total Checks" value={stats.totalChecks} color="blue" />
          <StatCard label="Categories" value={stats.categories} color="purple" />
          <StatCard label="Filtered Results" value={filteredInstances.length} color="emerald" />
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search instances..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-3 max-h-[70vh] overflow-y-auto pr-2">
            {filteredInstances.map((instance, index) => (
              <button
                key={instance.instance_id}
                onClick={() => setSelectedInstance(instance)}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  selectedInstance?.instance_id === instance.instance_id
                    ? 'bg-cyan-500/20 border-cyan-500 shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-800/50 border-slate-700 hover:border-slate-500 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-mono text-cyan-400">
                    #{index + 1}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    instance.category === 'Claude.md'
                      ? 'bg-purple-500/20 text-purple-300'
                      : 'bg-blue-500/20 text-blue-300'
                  }`}>
                    {instance.category}
                  </span>
                </div>
                <p className="text-white text-sm font-medium mt-2 line-clamp-2">
                  {instance.instance_id}
                </p>
                <p className="text-slate-400 text-xs mt-1 line-clamp-2">
                  {instance.user_query[0]?.substring(0, 100)}...
                </p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2">
            {selectedInstance ? (
              <InstanceDetail instance={selectedInstance} />
            ) : (
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 text-center">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-slate-400">Select an instance to view details</p>
              </div>
            )}
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: number; color: 'cyan' | 'blue' | 'purple' | 'emerald' }) {
  const colorClasses = {
    cyan: 'from-cyan-500 to-blue-500',
    blue: 'from-blue-500 to-indigo-500',
    purple: 'from-purple-500 to-pink-500',
    emerald: 'from-emerald-500 to-teal-500',
  }

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 relative overflow-hidden group">
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} opacity-0 group-hover:opacity-10 transition-opacity`} />
      <p className="text-slate-400 text-sm mb-1">{label}</p>
      <p className="text-3xl font-bold text-white">{value.toLocaleString()}</p>
    </div>
  )
}

function InstanceDetail({ instance }: { instance: Instance }) {
  const totalChecks = Object.values(instance.checklist).reduce((sum, cat) => sum + cat.checks.length, 0)

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
      <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-6 py-4 border-b border-slate-700">
        <h2 className="text-xl font-bold text-white">{instance.instance_id}</h2>
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <InfoItem label="Category" value={instance.category} />
          <InfoItem label="Version" value={instance.scaffold.version} />
          <InfoItem label="Total Checks" value={totalChecks.toString()} />
          <InfoItem label="Image" value={instance.image.split(':')[1] || instance.image} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">User Query</h3>
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <p className="text-white text-sm whitespace-pre-wrap">{instance.user_query[0]}</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Checklist</h3>
          <div className="space-y-4">
            {Object.entries(instance.checklist).map(([category, data]) => (
              <ChecklistCategoryItem key={category} category={category} data={data} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-slate-500 text-xs">{label}</p>
      <p className="text-white font-medium">{value}</p>
    </div>
  )
}

function ChecklistCategoryItem({ category, data }: { category: string; data: ChecklistCategory }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-slate-900/30 rounded-lg border border-slate-700 overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-800/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className={`w-2 h-2 rounded-full ${
            category === 'SP' ? 'bg-cyan-500' :
            category === 'System reminder' ? 'bg-yellow-500' :
            category === 'User query' ? 'bg-emerald-500' :
            category === 'Agents.md' ? 'bg-purple-500' :
            'bg-blue-500'
          }`} />
          <span className="text-white font-medium">{category}</span>
          <span className="text-xs text-slate-500">({data.checks.length} checks)</span>
        </div>
        <span className={`text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          <p className="text-slate-400 text-sm">{data.description}</p>
          <div className="space-y-2">
            {data.checks.map((check) => (
              <div key={check.check_id} className="bg-slate-800/50 rounded p-3 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    check.check_type === 'compliance' ? 'bg-cyan-500/20 text-cyan-300' :
                    check.check_type === 'understanding' ? 'bg-emerald-500/20 text-emerald-300' :
                    check.check_type === 'implementation' ? 'bg-purple-500/20 text-purple-300' :
                    'bg-blue-500/20 text-blue-300'
                  }`}>
                    {check.check_type}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">{check.check_id}</span>
                </div>
                <p className="text-slate-300 text-sm">{check.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
