import assert from 'node:assert';
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';

describe('Teste do Módulo de Login', function () {
    this.timeout(30000);

    it('Deve permitir o login quando usar credenciais validas', async function () {
        //Arrange (Criar constantes com credenciais a mensagems esperadas)
        const driver = await new Builder().forBrowser(Browser.CHROME).build();

        try {
            await driver.get('https://quick-notes.club');

            //Act (Interagir com a aplicaçao fazendo o login)
            await driver.findElement(By.id('login-email')).sendKeys('patgom2@hotmail.com');
            await driver.findElement(By.id('login-password')).sendKeys('Ritapati01', Key.RETURN);

            // Assert (Validar que o teste passou)
            await driver.wait(until.elementIsVisible(driver.findElement(By.id('user-name'))), 5000);
            const saudacao = await driver.findElement(By.id('user-name')).getText();
            assert.equal(saudacao, 'Hi, Patricia da Silva');
        } finally {
            await driver.quit();
        }
    });
});
