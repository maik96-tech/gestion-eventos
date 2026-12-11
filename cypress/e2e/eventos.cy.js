// Requiere la API y la app encendidas: npm start
describe("Flujo completo de eventos y participantes", () => {
  const title = `Evento Cypress ${Date.now()}`;
  const person = `Persona Cypress ${Date.now()}`;

  it("registra un evento nuevo", () => {
    cy.visit("/");
    cy.contains("a", "Registrar evento").click();
    cy.get("#title").type(title);
    cy.get("#date").type("2027-03-15");
    cy.get("#place").type("Auditorio Cypress");
    cy.get("#capacity").type("30");
    cy.contains("button", "Registrar evento").click();
    cy.contains("article", title).should("be.visible");
  });

  it("valida los campos obligatorios", () => {
    cy.visit("/eventos/nuevo");
    cy.contains("button", "Registrar evento").click();
    cy.contains("Escribe el nombre del evento.").should("be.visible");
  });

  it("busca el evento por nombre", () => {
    cy.visit("/");
    cy.get('input[aria-label="Buscar eventos"]').type(title);
    cy.contains("article", title).should("be.visible");
  });

  it("registra un participante", () => {
    cy.visit("/participantes");
    cy.get("#name").type(person);
    cy.get("#email").type("cypress@continental.edu.pe");
    cy.contains("button", "Registrar participante").click();
    cy.contains("li", person).should("be.visible");
  });

  it("inscribe al participante y lo muestra en los inscritos", () => {
    cy.visit("/");
    cy.contains("article", title).contains("a", "Ver detalle").click();
    cy.get('select[aria-label="Participante"]').select(person);
    cy.contains("button", "Inscribir").click();
    cy.contains("Inscripción registrada.").should("be.visible");
    cy.contains("li", person).should("be.visible");
  });

  it("edita el evento", () => {
    cy.visit("/");
    cy.contains("article", title).contains("a", "Editar").click();
    cy.get("#place").clear().type("Sala Editada");
    cy.contains("button", "Guardar cambios").click();
    cy.contains("article", title).should("contain", "Sala Editada");
  });

  it("elimina el evento", () => {
    cy.on("window:confirm", () => true);
    cy.visit("/");
    cy.contains("article", title).contains("button", "Eliminar").click();
    cy.contains("article", title).should("not.exist");
  });
});
