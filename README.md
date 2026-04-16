# Fintech Password Validator

Este repositório contém a implementação de um método de validação de senhas em **JavaScript**, desenvolvido através da metodologia **Test-Driven Development (TDD)**. 

## Requisitos do Sistema
O validador garante que a senha atenda aos seguintes critérios:
- Mínimo de 8 caracteres.
- Pelo menos uma letra maiúscula e uma minúscula.
- Pelo menos um número.
- Pelo menos um caractere especial (`!@#$%^&*`).
- Não conter espaços em branco.

## Decisões Arquiteturais e Refatoração
A abordagem TDD foi aplicada respeitando o ciclo **Red -> Green -> Refactor**. 
* **Fase Green:** Optei por utilizar regex em validações sequenciais. O objetivo era simplesmente fazer cada teste passar da forma mais rápida.
* **Fase Refactor:** Refatorei, principalmente, a lógica das validações regex em constantes, melhorando consideravelmente a legibilidade do código.

## Desafios Encontrados
A maior dificuldade deste projeto foi a mudança de mentalidade exigida para aplicar o ciclo do TDD. É comum o hábito de focar primeiro no desenvolvimento das features, construindo a solução antes de pensar em como testá-la. Inverter esse fluxo exigiu bastante esforço mental.