#!/usr/bin/env node

import { Command } from "commander";
import chalk from "chalk";



const program = new Command();


const minusLetters = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
const mayusLetters = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
const numbers = ['0','1','2','3','4','5','6','7','8','9'];
const symbols = ['!','¡','@','#','$','%','/','(',')','¿','?'];


program
    .name("psgenerator")
    .description("Generador de contraseñas CLI hecho en node")
    .version("1.0.0")








program
    .command("simple [l]")
    .description("Genera una contraseña simple con letras minúsculas")
    .action((l) => {
        if (!l) {
            console.log(chalk.red.bold("⚠️ Error, debe ingresar la cantidad de caracteres [l]"));
            return;
        }

        if (l >= 8 && l <= 20) {
            let op = 0;
            let psArr = [];
            let pw = '';

            while (op < l) {
                psArr.push(minusLetters[Math.floor(Math.random() * 26)]);

                op++;
            }

            pw = psArr.join('');

            console.log("Contraseña simple generada: "+chalk.green(pw));
        }else{
            console.log(chalk.red.bold("⚠️ La contraseña debe tener al menos 8 caracteres y como mucho 20 caracteres"));
        }
    })









    
program
    .command("medium [l]")
    .description("Genera una contraseña con letras y números")
    .action((l) => {
        if (!l) {
            console.log(chalk.red.bold("⚠️ Error, debe ingresar la cantidad de caracteres [l]"));
            return;
        }

        if (l >= 8 && l <= 20) {
            let op = 0;
            let psArr = [];
            let ps = '';
            

            while(op < l){
                let letOrNum = Math.floor(Math.random() * 3);

                switch (letOrNum) {
                    case 0:
                        psArr.push(minusLetters[Math.floor(Math.random() * 26)]);
                        break;
                    case 1:
                        psArr.push(mayusLetters[Math.floor(Math.random() * 26)]);
                        break;
                    default:
                        psArr.push(numbers[Math.floor(Math.random() * 10)]);
                        break;
                }

                op++;
            } 


            ps = psArr.join('');

            console.log("Contraseña media generada: "+chalk.green(ps));
        }else{
            console.log(chalk.red.bold("⚠️ La contraseña debe tener al menos 8 caracteres y como mucho 20 caracteres"));
        }       
    })







program
    .command("high [l]")
    .description("Genera una contraseña muy segura con letras, números y símbolos")
    .action((l) => {
        if (!l) {
            console.log(chalk.red.bold("⚠️ Error, debe ingresar la cantidad de caracteres [l]"));
            return;
        }

        if (l >= 8 && l <= 20) {
            let op = 0;
            let psArr = [];
            let ps = '';
            

            while(op < l){
                let letOrNum = Math.floor(Math.random() * 4);

                switch (letOrNum) {
                    case 0:
                        psArr.push(minusLetters[Math.floor(Math.random() * 26)]);
                        break;
                    case 1:
                        psArr.push(mayusLetters[Math.floor(Math.random() * 26)]);
                        break;
                    case 2:
                        psArr.push(symbols[Math.floor(Math.random() * 26)]);
                        break;
                    default:
                        psArr.push(numbers[Math.floor(Math.random() * 10)]);
                        break;
                }

                op++;
            } 


            ps = psArr.join('');

            console.log("Contraseña alta generada: "+chalk.green(ps));
         }else{
            console.log(chalk.red.bold("⚠️ La contraseña debe tener al menos 8 caracteres y como mucho 20 caracteres"));
         }
    })




program.parse(process.argv);
