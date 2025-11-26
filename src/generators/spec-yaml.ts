import { AnalysisResult, DomainSpec } from '../types'

export function generateDomainSpec(
    domainName: string,
    analysis: AnalysisResult,
    sourceFiles: string[]
): DomainSpec {
    const now = new Date().toISOString()

    const totalItems = analysis.terms.length + analysis.rules.length + analysis.contexts.length
    const approvedItems = 0 // Initial is 0
    const approvalRate = totalItems > 0 ? (approvedItems / totalItems) * 100 : 0

    return {
        domain_name: domainName,
        created_at: now,
        updated_at: now,
        language: 'ja',
        phase: 'analysis-completed',
        version: '1.0',

        sources: sourceFiles.map(file => ({
            file,
            type: 'meeting_notes',
            analyzed_at: now
        })),

        understanding: {
            overall: analysis.understandingScore.overall,
            context_boundaries: analysis.understandingScore.contextBoundaries,
            lifecycle: analysis.understandingScore.lifecycle,
            business_rules: analysis.understandingScore.businessRules,
            integration_patterns: analysis.understandingScore.integrationPatterns,
            exception_handling: analysis.understandingScore.exceptionHandling,
            non_functional: analysis.understandingScore.nonFunctional,
            notes: '初回分析完了。詳細はdomain_analysis.mdを参照。'
        },

        approvals: {
            ubiquitous_language: {
                generated: true,
                approved: 0,
                pending: analysis.terms.length,
                total: analysis.terms.length,
                approval_rate: 0,
                approved_items: [],
                pending_items: analysis.terms.map(t => ({
                    term: t.term,
                    reason: '初回生成、確認待ち',
                    priority: 'medium',
                    blocking: false,
                    asked_at: now
                }))
            },
            business_rules: {
                generated: true,
                approved: 0,
                pending: analysis.rules.length,
                total: analysis.rules.length,
                approval_rate: 0,
                approved_items: [],
                pending_items: analysis.rules.map(r => ({
                    rule: r.rule,
                    reason: '初回生成、確認待ち',
                    priority: 'medium',
                    blocking: false,
                    asked_at: now
                }))
            },
            context_boundaries: {
                generated: true,
                approved: 0,
                pending: analysis.contexts.length,
                total: analysis.contexts.length,
                approval_rate: 0,
                approved_items: [],
                pending_items: analysis.contexts.map(c => ({
                    context: c.name,
                    reason: '初回生成、確認待ち',
                    priority: 'medium',
                    blocking: false,
                    asked_at: now
                }))
            }
        },

        approval_gate: {
            threshold: 80,
            current_rate: Math.round(approvalRate),
            passed: approvalRate >= 80,
            blocking_items: analysis.questions
                .filter(q => q.blocking && q.priority === 'high')
                .map(q => ({
                    category: q.category,
                    item: q.question,
                    impact: '実装に影響'
                }))
        },

        next_steps: {
            immediate: analysis.questions
                .filter(q => q.priority === 'high' && q.blocking)
                .map(q => ({
                    action: q.id,
                    description: q.question,
                    priority: 'high',
                    blocking: true,
                    method: 'メール確認または次回会議'
                })),
            soon: analysis.questions
                .filter(q => q.priority === 'medium')
                .map(q => ({
                    action: q.id,
                    description: q.question,
                    priority: 'medium',
                    blocking: false,
                    method: '次回会議'
                }))
        },

        cc_sdd: {
            compatible: true,
            ready_for_spec_generation: approvalRate >= 80,
            target_specs: [
                {
                    name: domainName,
                    type: 'context',
                    status: 'waiting_approval'
                }
            ],
            format: {
                requirements_format: 'EARS',
                language: 'ja',
                include_examples: true
            }
        },

        changelog: [
            {
                version: '1.0',
                date: now,
                changes: ['初版作成', `${totalItems}個の項目を抽出`]
            }
        ]
    }
}
