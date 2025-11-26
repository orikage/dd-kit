export interface AnalysisResult {
    terms: Term[]
    rules: BusinessRule[]
    contexts: BoundedContext[]
    questions: Question[]
    contradictions: Contradiction[]
    understandingScore: UnderstandingScore
}

export interface Term {
    term: string
    definition: string
    aliases?: string[]
    lifecycle?: string[]
    relatedTerms?: string[]
    source: string
    confidence: number
}

export interface BusinessRule {
    rule: string
    type: 'invariant' | 'constraint' | 'policy'
    source: string
    confidence: number
}

export interface BoundedContext {
    name: string
    responsibilities: string[]
    relationships: ContextRelationship[]
    confidence: number
}

export interface ContextRelationship {
    targetContext: string
    type: string
}

export interface Question {
    id: string
    question: string
    priority: 'high' | 'medium' | 'low'
    category: string
    context: string
    blocking: boolean
}

export interface Contradiction {
    issue: string
    sources: string[]
    description: string
}

export interface UnderstandingScore {
    overall: number
    contextBoundaries: number
    lifecycle: number
    businessRules: number
    integrationPatterns: number
    exceptionHandling: number
    nonFunctional: number
}

export interface DomainSpec {
    domain_name: string
    created_at: string
    updated_at: string
    language: string
    phase: 'initialized' | 'analyzing' | 'analysis-completed' | 'spec-generated'
    version: string
    sources: Source[]
    understanding: Understanding
    approvals: Approvals
    approval_gate: ApprovalGate
    next_steps: NextSteps
    cc_sdd: CCSSDConfig
    changelog: ChangelogEntry[]
}

export interface Source {
    file: string
    type: 'meeting_notes' | 'requirements_doc' | 'other'
    analyzed_at: string
    participants?: string[]
}

export interface Understanding {
    overall: number
    context_boundaries: number
    lifecycle: number
    business_rules: number
    integration_patterns: number
    exception_handling: number
    non_functional: number
    notes?: string
}

export interface Approvals {
    ubiquitous_language: ApprovalCategory
    business_rules: ApprovalCategory
    context_boundaries: ApprovalCategory
}

export interface ApprovalCategory {
    generated: boolean
    approved: number
    pending: number
    total: number
    approval_rate: number
    approved_items: ApprovedItem[]
    pending_items: PendingItem[]
}

export interface ApprovedItem {
    term?: string
    rule?: string
    context?: string
    approved_by?: string
    approved_at?: string
    note?: string
}

export interface PendingItem {
    term?: string
    rule?: string
    context?: string
    reason: string
    candidates?: string[]
    priority: 'high' | 'medium' | 'low'
    blocking: boolean
    asked_at: string
    deadline?: string
    dependency?: string
}

export interface ApprovalGate {
    threshold: number
    current_rate: number
    passed: boolean
    blocking_items: BlockingItem[]
}

export interface BlockingItem {
    category: string
    item: string
    impact: string
}

export interface NextSteps {
    immediate: ActionItem[]
    soon?: ActionItem[]
    later?: ActionItem[]
}

export interface ActionItem {
    action: string
    description: string
    priority: 'high' | 'medium' | 'low'
    blocking: boolean
    method?: string
    deadline?: string
}

export interface CCSSDConfig {
    compatible: boolean
    ready_for_spec_generation: boolean
    target_specs: TargetSpec[]
    format: SpecFormat
}

export interface TargetSpec {
    name: string
    type: 'context' | 'aggregate' | 'service'
    status: 'waiting_approval' | 'ready' | 'generated'
}

export interface SpecFormat {
    requirements_format: 'EARS' | 'user-story' | 'other'
    language: string
    include_examples: boolean
}

export interface ChangelogEntry {
    version: string
    date: string
    changes: string[]
}
