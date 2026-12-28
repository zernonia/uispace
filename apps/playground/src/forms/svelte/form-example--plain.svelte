<script lang="ts">
  import { CheckIcon } from '@lucide/svelte'
  import { Checkbox, CheckboxIndicator } from '@ui-sdk/svelte/checkbox'
  import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@ui-sdk/svelte/field'
  import { Input } from '@ui-sdk/svelte/input'
  import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/svelte/radio'

  let saved = $state('')

  function save(event: SubmitEvent) {
    event.preventDefault()
    const data = new FormData(event.currentTarget as HTMLFormElement)
    saved = `${data.get('email')} is on the ${data.get('plan')} plan.`
  }
</script>

<form class="signup" onsubmit={save}>
  <Field name="email">
    <FieldLabel>Email</FieldLabel>
    <Input type="email" required placeholder="ada@lovelace.dev" />
    <FieldError match="valueMissing">Enter your email.</FieldError>
    <FieldError match="typeMismatch">Enter an email like ada@lovelace.dev.</FieldError>
  </Field>

  <FieldSet>
    <FieldLegend>Plan</FieldLegend>
    <RadioGroup name="plan" defaultValue="Team">
      {#each ['Solo', 'Team', 'Company'] as plan (plan)}
        <label data-slot="label">
          <Radio value={plan}><RadioIndicator /></Radio>
          {plan}
        </label>
      {/each}
    </RadioGroup>
  </FieldSet>

  <Field name="terms">
    <label data-slot="label">
      <Checkbox required>
        <CheckboxIndicator><CheckIcon aria-hidden="true" /></CheckboxIndicator>
      </Checkbox>
      I accept the terms
    </label>
    <FieldError>Accept the terms to go on.</FieldError>
  </Field>

  <button type="submit" data-slot="button" data-variant="solid">Sign up</button>
  <p role="status">{saved}</p>
</form>
