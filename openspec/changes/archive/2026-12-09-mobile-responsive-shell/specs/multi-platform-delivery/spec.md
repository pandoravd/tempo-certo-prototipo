# Spec Delta

## ADDED Requirements

### Requirement: Uso mobile via superfície web responsiva
O sistema SHALL permitir o uso das operações web essenciais (caso, modalidades, cálculo e demonstrativo) em navegador mobile através da superfície web responsiva, sem exigir um aplicativo nativo nesta etapa.

#### Scenario: Navegador no telefone
- **GIVEN** o usuário abre a aplicação web em um navegador de telefone
- **WHEN** ele executa o fluxo essencial de um cálculo
- **THEN** a experiência ocorre na mesma superfície web (adaptada), sem instalar um cliente nativo

### Requirement: Contrato nativo permanece futuro
O sistema SHALL continuar expondo o contrato público para um cliente mobile nativo futuro, e SHALL NÃO tratar a UI responsiva como substituto desse contrato de API.

#### Scenario: Separação entre UI responsiva e contrato nativo
- **WHEN** um integrador avalia o suporte mobile
- **THEN** a UI web responsiva cobre uso no navegador, enquanto o contrato documentado permanece a via para um cliente nativo futuro
