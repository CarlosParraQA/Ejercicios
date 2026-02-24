class aliviaElementos{
obtenerBotonProductos = () => cy.get('a[class="item focusable-primary"]').contains('Productos');

obtenerBotonTexto1 = () => cy.get('[data-cy="texto1"]').click();
obtenerBotonTexto2 = () => cy.get('[id="input_password"]').click();
obtenerBotonTexto3 = () => cy.get('[name="texto32"]').first().click(); // el primero
obtenerBotonTexto3_1 = () => cy.get('[name="texto32"]').last().click(); // el ultimo
obtenerBotonTexto3_2 = () => cy.get('[name="texto32"]').eq(8).click(); // el del medio
obtenerBotonTexto4 = () => cy.get('p[class="mb-6"]').click();
obtenerBotonTexto5 = () => cy.get('div[id="t1"]').children('p').click(); // el hijo
obtenerBotonTexto5_1 = () => cy.get('p[id="t1"]').parent('div').click(); // el padre
obtenerBotonTexto5_2 = () => cy.get('div[id="t1"] div h1').click() // Forma de Carlos
obtenerBotonTexto6 = () => cy.get('p[id="t1"]').contains('hola').click(); // Especifico por el texto que contiene el elemento
obtenerBotonTexto7 = () => cy.xpath('//*[@id="__next"]/div[2]/div/nav/ul/li[3]/a').click(); // Usando XPath

obtenerbotoncerrar = () => cy.get('svg[data-name="Layer 1"]');
obtenerH2 = () => cy.get('div[data-id="13c46cd"] h2[class="elementor-heading-title elementor-size-default"]');
}

export default new aliviaElementos();
