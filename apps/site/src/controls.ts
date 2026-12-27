// The UI SDK elements in the site's own chrome (the framework select, the segmented controls, the
// sidebar's groups, the accordions). They are more than half of the site's script, and the page is
// drawn without them: they arrive in a script of their own, right after the first one has run.
import '@ui-sdk/web/segmented-control'
import '@ui-sdk/web/collapsible'
import '@ui-sdk/web/accordion'
import '@ui-sdk/web/select'
