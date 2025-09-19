import { Given, Then, When } from "@badeball/cypress-cucumber-preprocessor";
import registerPage from "../../pages/daftar/registerPage";



const regist = new registerPage

Given('user already on register page', () => {
    regist.visit();
})
When('user enter Number HP {string}', (numberHP) => {
    regist.getNumberHP().should ('be.visible').type(numberHP, {force:true})
})
When('user enter email {string}', (emailUser) => {
    regist.getEmailField().should ('be.visible').type(emailUser, {force:true})
})
When('user enter Firstname {string}', (firstName) => {
    regist.getFieldFirstname().should ('be.visible').type(firstName, {force:true})
})
When('user enter Lastname {string}', (laststName) => {
    regist.getFieldLastname().should ('be.visible').type(laststName, {force:true})
})
When('user click Daftar button',() => {
    regist.getDaftarButton().click()
})
Then('successfull direct to Verifikasi No. Handphone page', () => {
    regist.getAssertSuccessFillRegister().should("contain", 'Pilih Metode Verifikasi')
})