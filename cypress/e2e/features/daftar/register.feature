@regist

Feature: Register - Cermati


    Background:
        Given user already on register page

    Scenario: Register with valid data
        When user enter Number HP "08127677589"
        And user enter email "bambang@yopmail.com"
        And user enter Firstname "bambang akbar"
        And user enter Lastname "sudibyo"
        And user click Daftar button
        Then successfull direct to Verifikasi No. Handphone page