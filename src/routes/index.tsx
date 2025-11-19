import { component$, useStylesScoped$, useSignal, Slot, $ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Field, Checkbox } from "@qds.dev/ui";


export default component$(() => {
  useStylesScoped$(`
    .parent-container {
      padding: 2rem;
      margin-left: auto;
      margin-top: 4rem;
      margin-right: auto;
      max-width: 600px;
      background-color: hsl(0, 0%, 100%);
      border-radius: 1rem;
      font-family: 'Karla', sans-serif;
    }
    
    h1 {
      font-size: 2rem;
      font-weight: 700;
      color: hsl(187, 24%, 22%);
      margin-bottom: 2rem;
    }
  `);
  return (
    <div class="parent-container">
      <h1>Contact Us</h1>
      <Container>
        <Form />
      </Container>
    </div>
  );
});

const Container = component$(() => {
  return (
    <div>
      <Slot />
    </div>
  );
});

const updateFirstName = (name: string) => {
  console.log(name);
};

const updateLastName = (name: string) => {
  console.log(name);
};

const updateEmail = (email: string) => {
  console.log(email);
};

const updateQueryType = (type: string) => {
  console.log(type);
};

const updateMessage = (message: string) => {
  console.log(message);
};

const updateConsent = (consent: boolean) => {
  console.log(consent);
};

const handleSubmit = $(() => {
  console.log("Form submitted");
});

const Form = component$(() => {
  const firstNameSig = useSignal("");
  const lastNameSig = useSignal("");
  const emailSig = useSignal("");
  const queryTypeSig = useSignal("");
  const messageSig = useSignal("");
  const consentSig = useSignal(false);

  useStylesScoped$(`
    .form-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .name-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    

    .required {
      color: hsl(169, 82%, 27%);
      margin-left: 0.25rem;
    }
    
    .query-type-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    
    .radio-option {
      display: flex;
      align-items: center;
      padding: 0.75rem;
      border: 1px solid hsl(186, 15%, 59%);
      border-radius: 0.5rem;
      cursor: pointer;
    }

    .field-label-container {
      display: flex;
      flex-direction: column;
      padding-bottom: 0.5rem;
      gap: 0.5rem;
      color: hsl(187, 24%, 22%);
      font-size: 1rem;
      width: auto max-content 375px;
      font-family: 'Karla', sans-serif;
      font-color: hsl(187, 24%, 22%);
      .field-input {
        width: auto max-content 375px;
        padding: 1rem;
        border: 1px solid hsl(186, 15%, 69%);
        border-radius: 0.75rem;
        font-family: 'Karla', sans-serif;
        font-size: 1.125rem;
        color: hsl(187, 24%, 22%);
      }
    }
    
    .radio-option:hover {
      border-color: hsl(169, 82%, 27%);
    }
    
    .radio-option.selected {
      background-color: hsl(148, 38%, 91%);
      border-color: hsl(169, 82%, 27%);
    }
    
    .radio-input {
      margin-right: 0.75rem;
      accent-color: hsl(169, 82%, 27%);
    }
    
    .textarea {
      width: 100%;
      min-height: 150px;
      padding: 0.75rem;
      border: 1px solid hsl(186, 15%, 59%);
      border-radius: 0.5rem;
      font-family: 'Karla', sans-serif;
      font-size: 1rem;
      color: hsl(187, 24%, 22%);
      resize: vertical;
    }
    
    .textarea:hover {
      border-color: hsl(169, 82%, 27%);
    }
    
    .textarea:focus {
      outline: none;
      border-color: hsl(169, 82%, 27%);
    }
    
    .checkbox-container {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }
    

    .radio-input {
      margin-top: 0.25rem;
      accent-color: hsl(169, 82%, 27%);
      width: 1.25rem;
      height: 1.25rem;
      cursor: pointer;
          
          .checkbox-root {
    
      
      .checkbox-input {
      margin-top: 0.25rem;
      accent-color: hsl(169, 82%, 27%);
      width: 1.25rem;
      height: 1.25rem;
      cursor: pointer;
    }
          .checkbox-label {
      font-size: 1rem;
      font-weight: 400;
      color: hsl(187, 24%, 22%);
      cursor: pointer;
    }
  }
    }
    
    .submit-button {
      width: 100%;
      padding: 1rem;
      background-color: hsl(169, 82%, 27%);
      color: hsl(0, 0%, 100%);
      border: none;
      border-radius: 0.5rem;
      font-family: 'Karla', sans-serif;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    
    .submit-button:hover {
      background-color: hsl(169, 82%, 20%);
    }
    
    @media (max-width: 640px) {
      .name-row,
      .query-type-container {
        grid-template-columns: 1fr;
      }
    }
  `);

  return (
    <form class="form-container" preventdefault:submit onSubmit$={handleSubmit}>
      <div class="name-row">
        <Field.Root class="field-root" name="firstName" bind:value={firstNameSig} required={true} onChange$={(name: string) => updateFirstName(name)} id="firstName">
          <div class="field-label-container">
            <Field.Label class="field-label">First Name <span class="required">*</span></Field.Label>
          <Field.Input class="field-input" type="text" required />
          </div>
        </Field.Root>
        
        <Field.Root name="lastName" bind:value={lastNameSig} required={true} onChange$={(name: string) => updateLastName(name)} id="lastName">
          <div class="field-label-container">
          <Field.Label class="field-label">Last Name <span class="required">*</span></Field.Label>
          <Field.Input class="field-input" type="text" required />
          </div>
        </Field.Root>
      </div>
      
      <Field.Root class="field-root"name="email" bind:value={emailSig} required={true} onChange$={(email: string) => updateEmail(email)} id="email">
        <div class="field-label-container">
          <Field.Label class="field-label">Email Address <span class="required">*</span></Field.Label>
        <Field.Input class="field-input" type="email" required />
        </div>
      </Field.Root>
      
      <div>
        <label class="field-label">Query Type <span class="required">*</span></label>
        <div class="query-type-container">
          <Checkbox.Root 
            class="checkbox-root"
            name="queryTypeGeneral"
            checked={queryTypeSig.value === 'general'}
            onChange$={(checked: boolean) => {
              if (checked) {
                queryTypeSig.value = 'general';
                updateQueryType('general');
              }
            }}
          >
              <Checkbox.Trigger class="radio-input" />
              <Checkbox.Label>General Enquiry</Checkbox.Label>
          </Checkbox.Root>
          
          <Checkbox.Root 
          class="checkbox-root"
            name="queryTypeSupport"
            checked={queryTypeSig.value === 'support'}
            onChange$={(checked: boolean) => {
              if (checked) {
                queryTypeSig.value = 'support';
                updateQueryType('support');
              }
            }}
          >

              <Checkbox.Trigger class="radio-input" />
              <Checkbox.Label>Support Request</Checkbox.Label>

          </Checkbox.Root>
        </div>
      </div>
      
      <div>
        <label class="field-label" for="message">Message <span class="required">*</span></label>
        <textarea 
          id="message"
          class="textarea" 
          required
          value={messageSig.value}
          onInput$={(e) => {
            messageSig.value = (e.target as HTMLTextAreaElement).value;
            updateMessage(messageSig.value);
          }}
        />
      </div>
      
      <div class="checkbox-container">
        <input 
          type="checkbox" 
          id="consent" 
          class="checkbox-input"
          checked={consentSig.value}
          onChange$={(e) => {
            consentSig.value = (e.target as HTMLInputElement).checked;
            updateConsent(consentSig.value);
          }}
          required
        />
        <label for="consent" class="checkbox-label">
          I consent to being contacted by the team <span class="required">*</span>
        </label>
      </div>
      
      <button type="submit" class="submit-button">
        Submit
      </button>
    </form>
  );
});




export const head: DocumentHead = {
  title: "Frontend Mentor | Contact form",
  meta: [
    {
      name: "description",
      content: "Contact form challenge from Frontend Mentor",
    },
  ],
};
