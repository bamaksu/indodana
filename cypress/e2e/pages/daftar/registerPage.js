const NUMBER_HP = "#mobilePhone"
const EMAIL_FIELD = "#email"
const FIELD_FIRSNAME = "#firstName"
const FIELD_LASTNAME = "#lastName"
const BUTTON_DAFTAR = "//button[@class='btn_SGZcZ btn-track btn--action_kallT RegistrationForm_form-container__button__pzJ9p']"
const NOTIF_SUCCESS_ADDED_USER = "//h1[normalize-space()='Pilih Metode Verifikasi']"


class registerPage {
    visit() {
        cy.visit('')
    }
    getNumberHP() {
        return cy.get(NUMBER_HP)
    }
    getEmailField() {
        return cy.get(EMAIL_FIELD)
    }
    getFieldFirstname () {
        return cy.get(FIELD_FIRSNAME)
    }
    getFieldLastname () {
        return cy.get(FIELD_LASTNAME)
    }
    getDaftarButton () {
        return cy.xpath(BUTTON_DAFTAR)
    }
    getAssertSuccessFillRegister () {
        return cy.xpath(NOTIF_SUCCESS_ADDED_USER)
    }

}

export default registerPage