import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import DeployPipeline from '../deploy-pipeline/deploy-pipeline.spec.mjs'
import CommitList from '../commit-list/commit-list.spec.mjs'
import LogViewer from '../log-viewer/log-viewer.spec.mjs'

export default defineComponent({
  name: 'DashboardDeploys',
  slug: 'dashboard-deploys',
  block: 'Dashboard',
  description: 'Deploys: run the pipeline, see the commits going out, and watch the result land in the build log.',
  controller: { create: 'createDashboardDeploys', from: '@uispace/core/blocks/dashboard-deploys', types: ['Stage', 'Commit', 'LogLine'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'stages', type: 'Stage[]', sync: 'setStages' },
    { name: 'commits', type: 'Commit[]', sync: 'setCommits' },
    { name: 'lines', type: 'LogLine[]', sync: 'setLines' },
    { name: 'branch', type: 'string', sync: 'setBranch', optional: true },
  ],
  events: [
    { name: 'finish', type: '{ ok: boolean; stage?: string }', option: 'onFinish' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: { actions: [] },
  mount: 'root',
  template: section('dashboard-deploys', [
    head(),
    el('p', { 'data-slot': 'block-note', 'data-bar': '', ':data-tone': 'state.result', 'aria-live': 'polite' }, [text('state.resultText')]),
    el('div', { 'data-slot': 'dashboard-deploys-grid' }, [
      use(DeployPipeline, { ':stages': 'state.stages', '@finish': 'controller.finish($event.ok, $event.stage)' }),
      use(CommitList, { ':commits': 'state.commits', ':branch': 'state.branch' }),
      use(LogViewer, { ':lines': 'state.lines', heading: 'production' }),
    ]),
  ]),
  demo: { imports: ['stages', 'commits', 'logLines'], props: { heading: "'Ship it'", subheading: "'Press Deploy: the result joins the log.'", stages: 'stages', commits: 'commits', lines: 'logLines' }, events: { finish: "e.ok ? 'Deployed' : `Failed at ${e.stage}`" } },
})
