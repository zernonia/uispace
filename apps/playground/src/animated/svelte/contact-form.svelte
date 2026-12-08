<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ContactForm from '@registry/svelte/contact-form.svelte'
  import { useLog } from '../../components/svelte/log'
  import { contactDetails } from '../items'

  const log = useLog()

</script>

<ContactForm title={'Talk to us'} subtitle={'Questions about Pro, licences or a custom component? We’re happy to help.'} details={contactDetails} onsend={(e) => log(`Sent by ${e.name}`)} />
