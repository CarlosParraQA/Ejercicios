import aliviaElementos from "../elementos/elementos";
import { normalice } from '../support/commands';

class aliviaAcciones{

  clickbotoncerrar (){
        aliviaElementos.obtenerbotoncerrar().click();
    }

  validarH2(){
    cy.fixture("textoEjemplos").then((data) => {
      aliviaElementos.obtenerH2().invoke('text').then(text => {expect(normalice(text)).to.contain(normalice(data.tituloPrincipal));});
    });
  }
}


export default new aliviaAcciones();