import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addJob,
  addSalary,
  applyCnisPreview,
  createCase,
  exportCaseJson,
  importCaseJson,
  previewCnisJson,
  removeJob,
  validateCase,
} from './case.js';

test('cria caso com nome obrigatório', () => {
  assert.throws(() => createCase({ nome: '  ' }), /obrigatório/);
  const c = createCase({ nome: 'Maria' });
  assert.equal(c.client.nome, 'Maria');
  assert.equal(validateCase(c).length, 0);
});

test('CRUD vínculos/salários e round-trip JSON', () => {
  let c = createCase({ nome: 'João' });
  c = {
    ...c,
    client: { ...c.client, sexo: 'M', complemento: 'Apto 1', observacao: 'Obs' },
    tempoOptions: {
      ...c.tempoOptions!,
      tipoContagem: 'especial-25',
      fator8595: true,
    },
  };
  c = addJob(c, {
    employer: 'Empresa A',
    cargo: 'Operador',
    start: '2000-01-01',
    end: '2010-12-31',
    factor: 1,
    especial: true,
  });
  c = addSalary(c, { competence: '2010-01', value: 2000 });
  const raw = exportCaseJson(c);
  const restored = importCaseJson(raw);
  assert.equal(restored.client.nome, 'João');
  assert.equal(restored.client.sexo, 'M');
  assert.equal(restored.client.complemento, 'Apto 1');
  assert.equal(restored.tempoOptions?.tipoContagem, 'especial-25');
  assert.equal(restored.tempoOptions?.fator8595, true);
  assert.equal(restored.jobs.length, 1);
  assert.equal(restored.jobs[0].cargo, 'Operador');
  assert.equal(restored.jobs[0].especial, true);
  assert.equal(restored.salaries.length, 1);
  const afterRemove = removeJob(restored, restored.jobs[0].id);
  assert.equal(afterRemove.jobs.length, 0);
});

test('createCase inclui defaults de tempoOptions', () => {
  const c = createCase({ nome: 'Ana' });
  assert.equal(c.tempoOptions?.tipoContagem, 'comum-transicao');
  assert.equal(c.tempoOptions?.minimoProporcionalHomem, 30);
  assert.equal(c.tempoOptions?.minimoIntegralMulher, 30);
});

test('createCase e round-trip incluem rmiOptions', () => {
  let c = createCase({ nome: 'RMI' });
  assert.equal(c.rmiOptions?.aliquota, '0,31');
  assert.equal(c.rmiOptions?.dataInicialCalculo, '1994-07-01');
  assert.equal(c.rmiOptions?.tabelaSobrevida, 'ambos');
  c = {
    ...c,
    rmiOptions: {
      ...c.rmiOptions!,
      especie: 'Aposentadoria Especial',
      contribuicaoAtual: { anos: 35, meses: 0, dias: 0 },
      fieldInclude: { ...c.rmiOptions!.fieldInclude, rg: false },
    },
  };
  const restored = importCaseJson(exportCaseJson(c));
  assert.equal(restored.rmiOptions?.especie, 'Aposentadoria Especial');
  assert.equal(restored.rmiOptions?.contribuicaoAtual.anos, 35);
  assert.equal(restored.rmiOptions?.fieldInclude.rg, false);
  assert.equal(restored.rmiOptions?.aliquota, '0,31');
});

test('CNIS preview exige confirmação', () => {
  const c = createCase({ nome: 'Ana' });
  const preview = previewCnisJson(
    JSON.stringify({
      client: { nome: 'Ana CNIS', cpf: '123' },
      jobs: [{ employer: 'X', start: '2015-01-01', end: '2018-01-01' }],
      salaries: [{ competence: '2017-01', value: 1500 }],
    }),
  );
  const untouched = applyCnisPreview(c, preview, false);
  assert.equal(untouched.jobs.length, 0);
  assert.equal(untouched.client.cpf, undefined);
  const applied = applyCnisPreview(c, preview, true);
  assert.equal(applied.jobs.length, 1);
  assert.equal(applied.client.cpf, '123');
});
