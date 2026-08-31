import z from 'https://cdn.jsdelivr.net/npm/zod@4.5.4/+esm'

const personSchema = z.object({
    first_name: z.string().min(2, { message: 'Il faut au moins 2 caractères' }),
    age: z.number().min(18, { message: 'Il faut au moins 18 ans' }).max(99, { message: 'Vous devez avoir moins de 100 ans' }),
    country: z.enum(['BE', 'FR', 'IT']),
    condition_validation: z.enum([true], { message: 'Vous devez accepter les conditions' })
})

/** @type {HTMLFormElement} */
const formRegistration = document.forms.registration
/** @type {HTMLInputElement} */
const inputFirstName = formRegistration.first_name
/** @type {HTMLInputElement} */
const inputAge = formRegistration.age
/** @type {HTMLSelectElement} */
const selectCountry = formRegistration.country
/** @type {HTMLInputElement} */
const inputCondition = formRegistration.condition_validation

document.querySelectorAll('select,input')
    .forEach(i => {
        i.addEventListener('input', e => {
            i.setCustomValidity('')
        })
        i.nextElementSibling('.error')
    })

formRegistration.addEventListener('submit', e => {
    
    // supprimer tous les messages d'erreur
    document.querySelectorAll('.error-message')
        .forEach(span => span.remove())
    
    // créer un objet sur base des valeurs des inputs
    const values = {
        first_name: inputFirstName.value,
        age: inputAge.valueAsNumber,
        country: selectCountry.value,
        condition_validation: inputCondition.checked
    }
    // valider les données
    const result = personSchema.safeParse(values)

    if(result.error) {
        // parcourir les erreurs pour les afficher
        for (let error of JSON.parse(result.error.message)) {
            /** @type {HTMLInputElement} */
            const input = document.querySelector('[name=' + error.path[0] + ']')
            const spanMessage = document.createElement('span')
            spanMessage.classList.add('error-message')
            spanMessage.innerText = error.message
            input.after(spanMessage)
            input.setCustomValidity(error.message)
        }
        e.preventDefault()
        return
    }
})