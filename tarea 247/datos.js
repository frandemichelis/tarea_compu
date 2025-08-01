import usuario from './usuario.js';
import cuenta_bancaria from './cuentabancaria.js';
import persona from './persona.js';

export let personas = {
    new persona ("fran","de_michelis", "07/07/07")
    new persona ("francesca", "de_michelis", "02/07/07")
}

const datos = {
    cuentas:{
        new cuenta_bancaria(),
        new cuenta_bancaria(),
        new cuenta_bancaria(),
        new cuenta_bancaria(),
    }
    usuarios:{
        new usuario(),
        new usuario(),
        new usuario(),
    }
}

export default datos