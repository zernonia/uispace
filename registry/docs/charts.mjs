// Docs for the chart set (see ui.mjs for the shape). Shared behaviour lives in
// packages/core/src/components/chart-kit.ts: values tween, legends toggle series, and the
// same keys move through every plot.
const NAV = [['← / →', 'Move between points'], ['Home / End', 'First or last point'], ['Escape', 'Hide the tooltip']]
const FORMAT = ['', '`Intl.NumberFormat` options for values and the scale, e.g. `{ notation: "compact" }`.']
const SERIES = ['', 'The series, in order: `id`, `label` and an optional `color` (any CSS colour; defaults to `--uv-chart-1` … `--uv-chart-6`).']
const ROWS = ['', 'One row per point: a `label` and `values`, an object with a number for each series `id`.']

export default {
  'area-chart': {
    intro: ['An area chart for one or more series over time. It grows up from the baseline when it scrolls into view, and new data morphs into place instead of redrawing. Legend entries hide and show series, and the rest settle around them. A crosshair glides between points with every series’ value in one tooltip.', 'Stack the areas to show a total and its parts, or overlap them to compare series directly.'],
    a11y: ['The plot is a focusable `role="img"` whose label lists every value. The arrow keys move the crosshair, so the tooltip works without a pointer.', 'Legend entries are toggle buttons with `aria-pressed`, and one series always stays on.', 'Under reduced motion values change at once.'],
    keys: NAV,
    props: { series: SERIES, data: ROWS, stacked: ['false', 'Stack the areas so the top edge is the total.'], curve: ["'smooth'", '`smooth` curves or `linear` segments.'], format: FORMAT },
    demos: [{ id: 'overlap', name: 'Overlapping', text: 'Series drawn over each other to compare them directly.', props: { stacked: 'false' } }, { id: 'linear', name: 'Straight lines', text: '`curve="linear"` joins the points with straight segments.', props: { curve: "'linear'" } }],
    faq: [['How do I change the colours?', 'Give a series a `color`, or set `--uv-chart-1` … `--uv-chart-6` in your theme to change the palette everywhere.'], ['What happens when I pass new data?', 'Every point tweens from its old value to the new one, and the axis moves to the new scale at once so it never jitters.']],
    pairs: ['stats-cards', 'card', 'segmented-control'],
    related: ['line-chart', 'column-chart', 'sparkline', 'bar-chart'],
  },
  'column-chart': {
    intro: ['Columns for several series, grouped side by side or stacked into one. Columns grow from the baseline one after another, spring to their new heights when the data changes, and re-flow when you hide a series in the legend. The group under the pointer is highlighted with every value in a tooltip.'],
    a11y: ['The plot is a focusable `role="img"` labelled with every value; the arrow keys move from group to group.', 'Legend entries are toggle buttons with `aria-pressed`.'],
    keys: NAV,
    props: { series: SERIES, data: ROWS, stacked: ['false', 'Stack the series in one column per group.'], format: FORMAT },
    demos: [{ id: 'stacked', name: 'Stacked', text: 'One column per quarter, made of its parts.', state: { stacked: 'true' } }],
    faq: [['How many groups fit?', 'The columns share the width, so a dozen groups is comfortable; past that, use the area chart or the bar list.']],
    pairs: ['card', 'toggle-group', 'stats-cards'],
    related: ['bar-chart', 'area-chart', 'bar-list', 'funnel-chart'],
  },
  'radar-chart': {
    intro: ['A radar chart for comparing a few series across the same qualities: skills, scores or product traits. The shapes grow out from the centre when the chart scrolls into view and morph when the data changes. Point at an axis, or move round with the arrow keys, to see each series’ value on it.'],
    a11y: ['The plot is a focusable `role="img"` labelled with every value; the arrow keys step round the axes and the tooltip lists the values.', 'Legend entries are toggle buttons with `aria-pressed`.'],
    keys: [['← / →', 'Previous or next axis'], ['Escape', 'Hide the tooltip']],
    props: { series: SERIES, data: ['', 'One row per axis: its `label` and `values` for each series `id`.'], max: ['', 'The value at the outer ring; the data’s maximum, rounded up, when left out.'], format: FORMAT },
    faq: [['How many axes work?', 'Between four and eight. Fewer than three is not a shape; more than ten gets hard to read.']],
    pairs: ['card', 'team-grid', 'segmented-control'],
    related: ['radial-bar-chart', 'area-chart', 'pie-chart', 'progress-ring'],
  },
  'radial-bar-chart': {
    intro: ['Each value as an arc on its own ring, like an activity tracker. The arcs sweep round when the chart scrolls into view and ease to new values. Pointing at a legend entry, or focusing it, lifts its ring and puts its share in the middle.'],
    a11y: ['The rings are a `role="img"` labelled with every value and its maximum. The legend entries are buttons, so the highlight works from the keyboard too.'],
    keys: [['Tab', 'Move through the legend; the focused ring is highlighted']],
    props: { data: ['', 'Rings from the outside in: `label`, `value`, and an optional `max` and `color`.'], max: ['', 'The value of a full ring, for rings without their own `max`.'], label: ["'Total'", 'The caption in the middle when nothing is chosen.'], format: FORMAT },
    faq: [['What does the middle show?', 'With a `max` for every ring, the average share; otherwise the total. Pointing at a ring shows its share instead.']],
    pairs: ['card', 'stats-cards', 'number-ticker'],
    related: ['progress-ring', 'donut-chart', 'gauge-chart', 'radar-chart'],
  },
  'gauge-chart': {
    intro: ['A half dial for one value against a range: health scores, load, budget used. The needle springs to the value, overshooting a touch like a real gauge, while the number counts up and the arc fills. Coloured zones along the rim show what counts as good, warning or bad.'],
    a11y: ['The gauge is a `role="meter"` with its value, range and a readable `aria-valuetext` (“72 Health score, between 0 and 100”).', 'Under reduced motion the needle and number go straight to the value.'],
    props: { value: ['', 'The value to show.'], min: ['0', 'The start of the dial.'], max: ['100', 'The end of the dial.'], label: ['', 'What the value measures, shown under it.'], zones: ['', 'Bands along the rim, each up to a value: `good`, `warn`, `bad` or `neutral`. The arc takes the colour of the zone the value is in.'], format: FORMAT },
    faq: [['Can the zones run high to low?', 'Yes: order them by `to` and give the low band `good` and the high band `bad`, for things like latency.']],
    pairs: ['card', 'stats-cards', 'meter'],
    related: ['progress-ring', 'radial-bar-chart', 'meter', 'number-ticker'],
  },
  'pie-chart': {
    intro: ['A pie chart for shares of a whole. The slices open like a fan when the chart scrolls into view and re-divide smoothly when the data changes. Pointing at a slice, its legend entry, or arrowing round them pulls the slice out from the centre and shows its share.'],
    a11y: ['The pie is a focusable `role="img"` labelled with every share; the arrow keys step through the slices. Legend entries are buttons with the same highlight.'],
    keys: [['← / →', 'Previous or next slice'], ['Escape', 'Put the slice back']],
    props: { data: ['', 'Slices: `label`, `value` and an optional `color`.'], format: FORMAT },
    faq: [['Pie or donut?', 'Use the pie when the shares are the story, and the donut chart when a total in the middle matters.']],
    pairs: ['card', 'bar-list', 'stats-cards'],
    related: ['donut-chart', 'radial-bar-chart', 'bar-list', 'radar-chart'],
  },
  'scatter-chart': {
    intro: ['A scatter chart for two measures at once, with a third as the size of each point: deals by size and days to close, pages by traffic and time on page. Points pop in one after another, glide to their new positions when the data changes, and fade when their series is hidden. The point nearest the pointer shows its values.'],
    a11y: ['The plot is a focusable `role="img"`; the arrow keys step through the points from left to right and the tooltip reads each one.', 'Legend entries are toggle buttons with `aria-pressed`.'],
    keys: [['← / →', 'Previous or next point, left to right'], ['Escape', 'Hide the tooltip']],
    props: { series: SERIES, points: ['', 'Points: `id`, `series` (a series id), `x`, `y`, and an optional `size` and `label`.'], xLabel: ['', 'The horizontal axis title.'], yLabel: ['', 'The vertical axis title.'], format: FORMAT },
    pairs: ['card', 'data-table', 'segmented-control'],
    related: ['line-chart', 'area-chart', 'heatmap-chart', 'bar-chart'],
  },
  'heatmap-chart': {
    intro: ['Days as a grid of weeks, each shaded by its value, like a contribution graph: commits, workouts, orders. The columns ripple in from the left when it scrolls into view. Point at a day, or move with the arrow keys, to see its date and value.'],
    a11y: ['The grid is a focusable `role="img"` labelled with the total and the busiest day. Up and down move a day, left and right a week, and the tooltip reads the day.'],
    keys: [['↑ / ↓', 'Previous or next day'], ['← / →', 'Previous or next week'], ['Escape', 'Hide the tooltip']],
    props: { data: ['', 'One entry per day: an ISO `date` and a `value`. Days that are missing count as zero.'], unit: ['', 'What a value counts, e.g. “commits”.'], levels: ['4', 'How many shades above empty.'], format: FORMAT },
    faq: [['How far back can it go?', 'Any span: a year is 53 columns. On narrow screens the grid scrolls sideways rather than shrinking the days.'], ['Which day does a week start on?', 'Sunday, like most contribution graphs; the rows are labelled Mon, Wed and Fri.']],
    pairs: ['card', 'stats-cards', 'team-grid'],
    related: ['mini-calendar', 'scatter-chart', 'bar-chart', 'timeline'],
  },
  'funnel-chart': {
    intro: ['A funnel for a flow with drop-off: sign-ups, checkouts, onboarding. Each stage is a bar as wide as its share of the first, growing out from the centre one after another, and between each pair is how many continued and how many dropped.'],
    a11y: ['An ordered list: each stage reads its label, value and share of the first, and the conversion between stages is plain text.'],
    props: { data: ['', 'Stages from the top down: `label` and `value`.'], format: FORMAT },
    pairs: ['stats-cards', 'card', 'pricing-toggle'],
    related: ['bar-list', 'column-chart', 'steps', 'progress-ring'],
  },
  'bar-list': {
    intro: ['A ranked list with a bar behind each row, for top pages, sources, countries or products. The rows sort themselves largest first, the bars grow in one after another and ease to new widths, and the first few show with a button for the rest.'],
    a11y: ['An ordered list: each row reads its label, value and share. The bars are decorative.'],
    props: { data: ['', 'Rows in any order: `label`, `value` and an optional `detail`.'], limit: ['5', 'How many rows show before “Show all”.'], valueLabel: ["'Value'", 'What the values are, used in the list’s label.'], format: FORMAT },
    pairs: ['card', 'pie-chart', 'stats-cards'],
    related: ['bar-chart', 'funnel-chart', 'data-list', 'data-table'],
  },
  sparkline: {
    intro: ['A trend the size of a word, for tables, stat cards and lists. It draws itself in when it scrolls into view, ends on a dot that breathes, and turns green when the trend is up and red when it is down, unless you choose the tone.'],
    a11y: ['A `role="img"` that reads the direction and the first and last values (“Signups this week: up from 12 to 28”).', 'Under reduced motion the line is simply there and the dot is still.'],
    props: { data: ['', 'The values, oldest first.'], label: ['', 'What the line shows, read before the trend.'], tone: ["'auto'", '`auto` follows the direction; `up`, `down` or `neutral` fix the colour.'], format: FORMAT },
    demos: [{ id: 'down', name: 'Falling', text: 'A downward trend colours itself red.', props: { data: 'sparkSets[1]', label: "'Churn'" } }],
    pairs: ['stats-cards', 'data-table', 'number-ticker'],
    related: ['line-chart', 'area-chart', 'stats-cards', 'number-ticker'],
  },
}
