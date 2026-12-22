# Practise-POO

Projeto de Programacao Orientada a Objetos (POO) em Java, modernizado com
backend Spring Boot (Java 25) e frontend React + TypeScript + Vite + Tailwind CSS em frontend/.
As classes de POO originais ficam em src/.

## Pre-requisitos

- JDK 25 (Temurin) instalado. Nao e preciso instalar o Maven: o projeto usa o
  Maven Wrapper (mvnw.cmd), que baixa o Maven automaticamente na primeira vez.
- Node.js para o frontend.

## Backend (Spring Boot, porta 8080)

No PowerShell, na raiz do projeto, aponte a sessao para o JDK 25 (o JAVA_HOME
global pode estar no JDK 8) e rode o wrapper:

    $env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"
    $env:Path = "$env:JAVA_HOME\bin;$env:Path"
    .\mvnw.cmd -version
    .\mvnw.cmd test
    .\mvnw.cmd spring-boot:run

Com o backend no ar, teste o endpoint:

    Invoke-RestMethod http://localhost:8080/api/ola

## Frontend (React + Vite + Tailwind CSS, porta 5173)

Em outro terminal:

    cd frontend
    npm.cmd install
    npm.cmd run dev

Depois abra http://localhost:5173 no navegador.
