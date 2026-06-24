import { configure } from 'vee-validate'
import { localize } from '@vee-validate/i18n'
import ptBR from '@vee-validate/i18n/dist/locale/pt_BR.json'

export default function setupVeeValidate() {
  configure({
    generateMessage: localize('pt_BR', ptBR),
    validateOnInput: true
  })
}
