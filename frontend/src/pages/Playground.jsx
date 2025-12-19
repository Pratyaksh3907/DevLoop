import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Terminal, Bug, Play, Save } from 'lucide-react'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import api from '../services/api'

/**
 * Playground Page - AI Workspace
 * Features:
 * - Left panel: Task input area
 * - Right panel: Tabbed interface (Editor, Console, Debug)
 * - Futuristic borders and glowing accents
 * - Execute and save functionality
 * 
 * This is the main workspace where users interact with AI agents
 */
const Playground = () => {
    const [activeTab, setActiveTab] = useState('editor')
    const [taskInput, setTaskInput] = useState('')
    const [code, setCode] = useState('// Your generated code will appear here...')
    const [consoleOutput, setConsoleOutput] = useState('Console ready...')
    const [debugResult, setDebugResult] = useState(null)
    const [isDebugging, setIsDebugging] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isExecuting, setIsExecuting] = useState(false)

    const tabs = [
        { id: 'editor', label: 'Editor', icon: Code2 },
        { id: 'console', label: 'Console', icon: Terminal },
        { id: 'debug', label: 'Debug', icon: Bug },
    ]

    const handleExecute = async () => {
        if (!code || code.startsWith('//')) {
            setConsoleOutput('No code to execute!')
            setActiveTab('console')
            return
        }

        setIsExecuting(true)
        setConsoleOutput('Executing code...')
        setActiveTab('console')

        try {
            const response = await api.post('/code/execute', {
                code: code,
                language: 'python' // Defaulting to python for now as per backend
            })

            if (response.data.status === 'success') {
                setConsoleOutput(response.data.output || 'Code executed successfully (no output).')
            } else {
                setConsoleOutput(`Error: ${response.data.error || 'Unknown execution error'}`)
            }
        } catch (error) {
            setConsoleOutput(`Execution failed: ${error.message}`)
        } finally {
            setIsExecuting(false)
        }
    }

    const handleGenerate = async () => {
        if (!taskInput.trim()) return

        setIsLoading(true)
        setConsoleOutput('Generating code...')

        try {
            const response = await api.post('/agent/run', {
                task: taskInput,
                language: 'python', // You might want to make this selectable
                agent_type: 'code_generator'
            })

            if (response.data.status === 'success') {
                const generatedCode = response.data.result.code
                setCode(generatedCode)
                setConsoleOutput(response.data.result.explanation || 'Code generated successfully!')
                setActiveTab('editor')
            } else {
                setConsoleOutput(`Generation error: ${response.data.message}`)
            }
        } catch (error) {
            setConsoleOutput(`Generation failed: ${error.message}`)
        } finally {
            setIsLoading(false)
        }
    }

    const handleDebug = async () => {
        if (!code || code.startsWith('//')) {
            setConsoleOutput('No code to debug!')
            setActiveTab('console')
            return
        }

        setIsDebugging(true)
        setActiveTab('debug')
        setDebugResult(null)

        try {
            const response = await api.post('/code/debug', {
                code: code,
                language: 'python'
            })

            // The backend returns the raw result directly
            setDebugResult(response.data)

        } catch (error) {
            setDebugResult({
                analysis: `Debugging failed: ${error.message}`,
                errors_found: [],
                suggestions: []
            })
        } finally {
            setIsDebugging(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-dark">
            <Navbar />

            {/* Main Workspace */}
            <div className="pt-16 h-screen flex flex-col">
                <div className="flex-1 flex overflow-hidden">
                    {/* Left Panel - Task Input */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="w-full md:w-1/3 border-r border-cyber-blue/30 glass-panel p-6 overflow-y-auto"
                    >
                        <div className="space-y-4">
                            <div>
                                <h2 className="text-2xl font-bold text-glass-white mb-2 flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-ai-glow rounded-full animate-pulse-glow" />
                                    <span>Task Input</span>
                                </h2>
                                <p className="text-sm text-gray-accent">
                                    Describe what you want to build, and AI will generate code for you
                                </p>
                            </div>

                            {/* Task Input Textarea */}
                            <div>
                                <label className="block text-sm font-medium text-glass-white mb-2">
                                    What do you want to build?
                                </label>
                                <textarea
                                    value={taskInput}
                                    onChange={(e) => setTaskInput(e.target.value)}
                                    placeholder="Example: Create a function to calculate Fibonacci numbers..."
                                    className="w-full h-48 px-4 py-3 bg-gunmetal/70 backdrop-blur-sm border border-gray-accent/30 rounded-lg text-glass-white placeholder-gray-accent focus:outline-none focus:border-cyber-blue focus:ring-2 focus:ring-cyber-blue/50 transition-all resize-none"
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-3">
                                <Button
                                    variant="gradient"
                                    className="w-full flex items-center justify-center space-x-2"
                                    onClick={handleGenerate}
                                    disabled={isLoading}
                                >
                                    <Code2 className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                                    <span>{isLoading ? 'Generating...' : 'Generate Code'}</span>
                                </Button>

                                <Button
                                    variant="primary"
                                    className="w-full flex items-center justify-center space-x-2"
                                    onClick={handleExecute}
                                    disabled={isExecuting}
                                >
                                    <Play className={`w-5 h-5 ${isExecuting ? 'animate-pulse' : ''}`} />
                                    <span>{isExecuting ? 'Executing...' : 'Execute'}</span>
                                </Button>

                                <Button
                                    variant="outline"
                                    className="w-full flex items-center justify-center space-x-2"
                                    onClick={handleDebug}
                                    disabled={isDebugging}
                                >
                                    <Bug className={`w-5 h-5 ${isDebugging ? 'animate-pulse' : ''}`} />
                                    <span>{isDebugging ? 'Debugging...' : 'Debug Code'}</span>
                                </Button>
                            </div>

                            {/* Agent Status */}
                            <div className="glass-card p-4 mt-6">
                                <h3 className="text-sm font-semibold text-glass-white mb-3">Agent Status</h3>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-accent">Code Generator</span>
                                        <span className={`flex items-center space-x-1 ${isLoading ? 'text-yellow-400' : 'text-ai-glow'}`}>
                                            <div className="w-2 h-2 bg-current rounded-full" />
                                            <span>{isLoading ? 'Thinking...' : 'Ready'}</span>
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-accent">Debugger</span>
                                        <span className={`flex items-center space-x-1 ${isDebugging ? 'text-yellow-400' : 'text-ai-glow'}`}>
                                            <div className="w-2 h-2 bg-current rounded-full" />
                                            <span>{isDebugging ? 'Analysing...' : 'Ready'}</span>
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-accent">Executor</span>
                                        <span className={`flex items-center space-x-1 ${isExecuting ? 'text-yellow-400' : 'text-ai-glow'}`}>
                                            <div className="w-2 h-2 bg-current rounded-full" />
                                            <span>{isExecuting ? 'Running...' : 'Ready'}</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Panel - Editor/Console/Debug */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="flex-1 flex flex-col glass-panel"
                    >
                        {/* Tab Navigation */}
                        <div className="flex items-center border-b border-cyber-blue/30 px-6">
                            {tabs.map((tab) => {
                                const Icon = tab.icon
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`
                      flex items-center space-x-2 px-6 py-4 border-b-2 transition-all
                      ${activeTab === tab.id
                                                ? 'border-cyber-blue text-cyber-blue'
                                                : 'border-transparent text-gray-accent hover:text-glass-white'
                                            }
                    `}
                                    >
                                        <Icon className="w-4 h-4" />
                                        <span className="font-medium">{tab.label}</span>
                                    </button>
                                )
                            })}
                        </div>

                        {/* Tab Content */}
                        <div className="flex-1 p-6 overflow-auto">
                            {activeTab === 'editor' && (
                                <div className="h-full">
                                    <div className="h-full bg-gunmetal/50 rounded-lg border border-gray-accent/30 p-4">
                                        <textarea
                                            value={code}
                                            onChange={(e) => setCode(e.target.value)}
                                            className="w-full h-full bg-transparent text-glass-white font-mono text-sm resize-none focus:outline-none"
                                            spellCheck="false"
                                        />
                                    </div>
                                </div>
                            )}

                            {activeTab === 'console' && (
                                <div className="h-full">
                                    <div className="h-full bg-gunmetal/50 rounded-lg border border-gray-accent/30 p-4">
                                        <pre className="text-ai-glow font-mono text-sm whitespace-pre-wrap">
                                            {consoleOutput}
                                        </pre>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'debug' && (
                                <div className="h-full">
                                    <div className="h-full bg-gunmetal/50 rounded-lg border border-gray-accent/30 p-4 overflow-y-auto">
                                        {isDebugging ? (
                                            <div className="flex items-center justify-center h-full text-cyber-blue animate-pulse">
                                                Analysing code...
                                            </div>
                                        ) : debugResult ? (
                                            <div className="space-y-6">
                                                <div>
                                                    <h3 className="text-glass-white font-bold mb-2">Analysis</h3>
                                                    <p className="text-gray-accent text-sm">{debugResult.analysis}</p>
                                                </div>

                                                {debugResult.suggestions && debugResult.suggestions.length > 0 && (
                                                    <div>
                                                        <h3 className="text-glass-white font-bold mb-2">Suggestions</h3>
                                                        <ul className="list-disc list-inside space-y-1">
                                                            {debugResult.suggestions.map((suggestion, i) => (
                                                                <li key={i} className="text-sm text-ai-glow">
                                                                    {typeof suggestion === 'string' ? suggestion : suggestion.message}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}

                                                {debugResult.fixed_code && debugResult.fixed_code !== code && (
                                                    <div>
                                                        <h3 className="text-glass-white font-bold mb-2">Suggested Fix</h3>
                                                        <div className="bg-black/30 p-3 rounded-lg border border-gray-accent/20">
                                                            <pre className="text-xs font-mono text-gray-300 overflow-x-auto">
                                                                {debugResult.fixed_code}
                                                            </pre>
                                                        </div>
                                                        <Button
                                                            variant="primary"
                                                            className="mt-2 text-xs py-1"
                                                            onClick={() => {
                                                                setCode(debugResult.fixed_code)
                                                                setActiveTab('editor')
                                                            }}
                                                        >
                                                            Apply Fix
                                                        </Button>
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center h-full text-gray-accent opacity-50 space-y-2">
                                                <Bug className="w-12 h-12" />
                                                <p>Run debug to analyze your code</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Playground
