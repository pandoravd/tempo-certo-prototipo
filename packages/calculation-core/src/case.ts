export interface ClientData {
  nome: string;
  mae?: string;
  nascimento?: string;
  cpf?: string;
  nit?: string;
  requerimento?: string;
  endereco?: string;
  complemento?: string;
  beneficio?: string;
  aps?: string;
  rg?: string;
  ctps?: string;
  observacao?: string;
  sexo?: 'M' | 'F';
}

export type TempoTipoContagem =
  | 'comum-transicao'
  | 'especial-25'
  | 'especial-20'
  | 'especial-15'
  | 'lc142-33-28'
  | 'lc142-29-24'
  | 'lc142-25-20';

export type TempoConcomitanciaPreferencia = 'especial' | 'normal' | 'lancamento';

export type TempoOrdemExibicao = 'datas' | 'lancamento';

export interface TempoOptions {
  tipoContagem: TempoTipoContagem;
  minimoProporcionalHomem: number;
  minimoProporcionalMulher: number;
  minimoIntegralHomem: number;
  minimoIntegralMulher: number;
  concomitanciaPreferencia: TempoConcomitanciaPreferencia;
  exibirFormaConcomitantes: boolean;
  exibicaoCompletaDemonstrativo: boolean;
  ordemExibicao: TempoOrdemExibicao;
  exibirOrdemDatasPlanilha: boolean;
  fator8595: boolean;
  professor: boolean;
}

export const DEFAULT_TEMPO_OPTIONS: TempoOptions = {
  tipoContagem: 'comum-transicao',
  minimoProporcionalHomem: 30,
  minimoProporcionalMulher: 25,
  minimoIntegralHomem: 35,
  minimoIntegralMulher: 30,
  concomitanciaPreferencia: 'especial',
  exibirFormaConcomitantes: false,
  exibicaoCompletaDemonstrativo: false,
  ordemExibicao: 'datas',
  exibirOrdemDatasPlanilha: true,
  fator8595: false,
  professor: false,
};

export interface RmiYmd {
  anos: number;
  meses: number;
  dias: number;
}

export interface RmiFieldInclude {
  nome: boolean;
  endereco: boolean;
  complemento: boolean;
  nit: boolean;
  beneficio: boolean;
  aps: boolean;
  rg: boolean;
  ctps: boolean;
  cpf: boolean;
  observacao: boolean;
}

export interface RmiOptions {
  especie: string;
  filiadoRgps1999: boolean;
  naoExcederMedia12: boolean;
  dataFinalCalculo: string;
  aliquota: string;
  aplicarFator8595: boolean;
  salariosAntigosTodos: boolean;
  salariosAntigosSeMenos60: boolean;
  dataInicialCalculo: string;
  usarDataMinimoDivisor: boolean;
  demonstrarSalariosAntigos: boolean;
  usarMeusIndices: boolean;
  usarMeusTetos: boolean;
  tabelaSobrevida: 'ambos' | 'homens';
  naoAplicarFatorPrevidenciario: boolean;
  naoAplicarMinimoDivisor: boolean;
  naoAplicarRegra80: boolean;
  naoAplicarIndicesNegativos: boolean;
  contribuicaoAtual: RmiYmd;
  pedagio: RmiYmd;
  lei9876: RmiYmd;
  ec20: RmiYmd;
  desconsiderarCarencia: boolean;
  desconsiderarIdadeMinima: boolean;
  regra80APartirDe: number;
  usarIndice4Digitos: boolean;
  calcularMelhorPbc: boolean;
  melhorPbcMeses: number;
  somarConcomitantesAoTransferir: boolean;
  exibirHistoricoNoFormulario: boolean;
  fieldInclude: RmiFieldInclude;
}

const emptyYmd = (): RmiYmd => ({ anos: 0, meses: 0, dias: 0 });

export const DEFAULT_RMI_OPTIONS: RmiOptions = {
  especie: 'Auxílio Doença (regra Decreto 6939/09)',
  filiadoRgps1999: false,
  naoExcederMedia12: false,
  dataFinalCalculo: '',
  aliquota: '0,31',
  aplicarFator8595: false,
  salariosAntigosTodos: false,
  salariosAntigosSeMenos60: false,
  dataInicialCalculo: '1994-07-01',
  usarDataMinimoDivisor: false,
  demonstrarSalariosAntigos: false,
  usarMeusIndices: false,
  usarMeusTetos: false,
  tabelaSobrevida: 'ambos',
  naoAplicarFatorPrevidenciario: false,
  naoAplicarMinimoDivisor: false,
  naoAplicarRegra80: false,
  naoAplicarIndicesNegativos: false,
  contribuicaoAtual: emptyYmd(),
  pedagio: emptyYmd(),
  lei9876: emptyYmd(),
  ec20: emptyYmd(),
  desconsiderarCarencia: false,
  desconsiderarIdadeMinima: false,
  regra80APartirDe: 2,
  usarIndice4Digitos: false,
  calcularMelhorPbc: false,
  melhorPbcMeses: 12,
  somarConcomitantesAoTransferir: false,
  exibirHistoricoNoFormulario: false,
  fieldInclude: {
    nome: true,
    endereco: true,
    complemento: true,
    nit: true,
    beneficio: true,
    aps: true,
    rg: true,
    ctps: true,
    cpf: true,
    observacao: true,
  },
};

export interface JobLink {
  id: string;
  employer: string;
  cargo?: string;
  start: string;
  end: string;
  factor?: number;
  especial?: boolean;
}

export interface SalaryEntry {
  id: string;
  competence: string;
  value: number;
}

export type CaseStatus = 'Em andamento' | 'Exemplo' | 'Concluído';

export interface CaseRecord {
  id: string;
  title: string;
  status: CaseStatus;
  client: ClientData;
  jobs: JobLink[];
  salaries: SalaryEntry[];
  modalities: string[];
  tempoOptions?: TempoOptions;
  rmiOptions?: RmiOptions;
  createdAt: string;
  updatedAt: string;
  schemaVersion: number;
}

export interface ValidationIssue {
  field: string;
  message: string;
}

function nowIso(): string {
  return new Date().toISOString();
}

function makeId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createCase(input: { nome: string; title?: string }): CaseRecord {
  const nome = input.nome?.trim();
  if (!nome) {
    throw new Error('Nome do segurado é obrigatório');
  }
  const ts = nowIso();
  return {
    id: makeId('case'),
    title: input.title?.trim() || `Cálculo - ${nome}`,
    status: 'Em andamento',
    client: { nome },
    jobs: [],
    salaries: [],
    modalities: [],
    tempoOptions: { ...DEFAULT_TEMPO_OPTIONS },
    rmiOptions: {
      ...DEFAULT_RMI_OPTIONS,
      contribuicaoAtual: { ...DEFAULT_RMI_OPTIONS.contribuicaoAtual },
      pedagio: { ...DEFAULT_RMI_OPTIONS.pedagio },
      lei9876: { ...DEFAULT_RMI_OPTIONS.lei9876 },
      ec20: { ...DEFAULT_RMI_OPTIONS.ec20 },
      fieldInclude: { ...DEFAULT_RMI_OPTIONS.fieldInclude },
    },
    createdAt: ts,
    updatedAt: ts,
    schemaVersion: 1,
  };
}

export function validateCase(caseRecord: CaseRecord): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!caseRecord.client?.nome?.trim()) {
    issues.push({ field: 'client.nome', message: 'Nome do segurado é obrigatório' });
  }
  for (const [i, job] of caseRecord.jobs.entries()) {
    if (!job.start || !job.end) {
      issues.push({ field: `jobs[${i}]`, message: 'Vínculo exige início e fim' });
    }
  }
  for (const modalityId of caseRecord.modalities) {
    if (!modalityId?.trim()) {
      issues.push({ field: 'modalities', message: 'Modalidade vazia não é permitida' });
    }
  }
  return issues;
}

export function addJob(caseRecord: CaseRecord, job: Omit<JobLink, 'id'> & { id?: string }): CaseRecord {
  const next: CaseRecord = {
    ...caseRecord,
    jobs: [...caseRecord.jobs, { ...job, id: job.id || makeId('job') }],
    updatedAt: nowIso(),
  };
  return next;
}

export function updateJob(caseRecord: CaseRecord, jobId: string, patch: Partial<JobLink>): CaseRecord {
  return {
    ...caseRecord,
    jobs: caseRecord.jobs.map((j) => (j.id === jobId ? { ...j, ...patch, id: j.id } : j)),
    updatedAt: nowIso(),
  };
}

export function removeJob(caseRecord: CaseRecord, jobId: string): CaseRecord {
  return {
    ...caseRecord,
    jobs: caseRecord.jobs.filter((j) => j.id !== jobId),
    updatedAt: nowIso(),
  };
}

export function addSalary(caseRecord: CaseRecord, salary: Omit<SalaryEntry, 'id'> & { id?: string }): CaseRecord {
  return {
    ...caseRecord,
    salaries: [...caseRecord.salaries, { ...salary, id: salary.id || makeId('sal') }],
    updatedAt: nowIso(),
  };
}

export function removeSalary(caseRecord: CaseRecord, salaryId: string): CaseRecord {
  return {
    ...caseRecord,
    salaries: caseRecord.salaries.filter((s) => s.id !== salaryId),
    updatedAt: nowIso(),
  };
}

export function setModalities(caseRecord: CaseRecord, modalities: string[]): CaseRecord {
  return { ...caseRecord, modalities: [...modalities], updatedAt: nowIso() };
}

export function exportCaseJson(caseRecord: CaseRecord): string {
  return JSON.stringify(caseRecord, null, 2);
}

export function importCaseJson(raw: string): CaseRecord {
  const parsed = JSON.parse(raw) as CaseRecord;
  const issues = validateCase(parsed);
  if (issues.length) {
    throw new Error(issues.map((i) => i.message).join('; '));
  }
  if (!parsed.id || !Array.isArray(parsed.jobs) || !Array.isArray(parsed.salaries)) {
    throw new Error('JSON de caso inválido');
  }
  return {
    ...parsed,
    jobs: parsed.jobs ?? [],
    salaries: parsed.salaries ?? [],
    modalities: parsed.modalities ?? [],
    tempoOptions: parsed.tempoOptions
      ? { ...DEFAULT_TEMPO_OPTIONS, ...parsed.tempoOptions }
      : { ...DEFAULT_TEMPO_OPTIONS },
    rmiOptions: (() => {
      const merged = parsed.rmiOptions
        ? {
            ...DEFAULT_RMI_OPTIONS,
            ...parsed.rmiOptions,
            contribuicaoAtual: { ...DEFAULT_RMI_OPTIONS.contribuicaoAtual, ...parsed.rmiOptions.contribuicaoAtual },
            pedagio: { ...DEFAULT_RMI_OPTIONS.pedagio, ...parsed.rmiOptions.pedagio },
            lei9876: { ...DEFAULT_RMI_OPTIONS.lei9876, ...parsed.rmiOptions.lei9876 },
            ec20: { ...DEFAULT_RMI_OPTIONS.ec20, ...parsed.rmiOptions.ec20 },
            fieldInclude: { ...DEFAULT_RMI_OPTIONS.fieldInclude, ...parsed.rmiOptions.fieldInclude },
          }
        : {
            ...DEFAULT_RMI_OPTIONS,
            contribuicaoAtual: { ...DEFAULT_RMI_OPTIONS.contribuicaoAtual },
            pedagio: { ...DEFAULT_RMI_OPTIONS.pedagio },
            lei9876: { ...DEFAULT_RMI_OPTIONS.lei9876 },
            ec20: { ...DEFAULT_RMI_OPTIONS.ec20 },
            fieldInclude: { ...DEFAULT_RMI_OPTIONS.fieldInclude },
          };
      if (!String(merged.especie || '').trim()) merged.especie = DEFAULT_RMI_OPTIONS.especie;
      return merged;
    })(),
    schemaVersion: parsed.schemaVersion ?? 1,
  };
}

export interface CnisPreview {
  client: Partial<ClientData>;
  jobs: Omit<JobLink, 'id'>[];
  salaries: Omit<SalaryEntry, 'id'>[];
}

export function previewCnisJson(raw: string): CnisPreview {
  const data = JSON.parse(raw) as {
    client?: Partial<ClientData>;
    jobs?: Array<Partial<JobLink>>;
    salaries?: Array<Partial<SalaryEntry>>;
  };
  return {
    client: data.client ?? {},
    jobs: (data.jobs ?? []).map((j) => ({
      employer: j.employer || 'Vínculo CNIS',
      cargo: j.cargo,
      start: j.start || '',
      end: j.end || '',
      factor: j.factor ?? 1,
      especial: j.especial ?? false,
    })),
    salaries: (data.salaries ?? []).map((s) => ({
      competence: s.competence || '',
      value: Number(s.value) || 0,
    })),
  };
}

export function applyCnisPreview(caseRecord: CaseRecord, preview: CnisPreview, confirmed: boolean): CaseRecord {
  if (!confirmed) {
    return caseRecord;
  }
  let next: CaseRecord = {
    ...caseRecord,
    client: { ...caseRecord.client, ...preview.client, nome: preview.client.nome?.trim() || caseRecord.client.nome },
    updatedAt: nowIso(),
  };
  for (const job of preview.jobs) {
    next = addJob(next, job);
  }
  for (const salary of preview.salaries) {
    next = addSalary(next, salary);
  }
  return next;
}
