---
title: "AI Maturity Assessment — Pilar 2: Ciclo de Vida DevOps"
description: "Formulario de assessment cubriendo 10 capacidades en Ciclo de Vida DevOps"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "pilar-2", "devops-lifecycle", "forms", "es"]
---

# AI Maturity Assessment — Pilar 2: Ciclo de Vida DevOps

> Formulario de descubrimiento para el Pilar 2 (P2) del AI Maturity Framework, cubriendo automatización CI/CD, escaneo de seguridad, gestión de releases, observabilidad y evaluaciones de estrategia para S3, S6 y S7.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Formato estructurado con frontmatter YAML, TOC, niveles L0–L4 |
| 2.0.0 | 2025-10-15 | Paula Silva | Formulario inicial estructurado con niveles de madurez L0–L4 |

## Table of Contents

- [1. Información del Respondiente](#1-información-del-respondiente)
- [2. Instrucciones](#2-instrucciones)
- [3. Capacidad 2.1 — Automatización de Pipeline CI/CD](#3-capacidad-21--automatización-de-pipeline-cicd)
- [4. Capacidad 2.2 — Escaneo de Seguridad y DevSecOps](#4-capacidad-22--escaneo-de-seguridad-y-devsecops)
- [5. Capacidad 2.3 — Gestión de Releases y Despliegue](#5-capacidad-23--gestión-de-releases-y-despliegue)
- [6. Capacidad 2.4 — Observabilidad y Gestión de Incidentes](#6-capacidad-24--observabilidad-y-gestión-de-incidentes)

---

## 1. Información del Respondiente

| Campo | Respuesta |
|-------|-----------|
| **Nombre de la Empresa** | |
| **Nombre del Respondiente** | |
| **Cargo / Posición** | |
| **Fecha** | |

---

## 2. Instrucciones

- Para cada pregunta, seleccione la opción que mejor describe su estado actual.
- Los campos marcados con **\*** son **OBLIGATORIOS** — debe proporcionar la información solicitada.
- Sea específico con métricas y cantidades cuando se solicite.

**Referencia de Niveles de Madurez:**

| Nivel | Nombre | Descripción |
|-------|--------|-------------|
| **L0** | Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| **L1** | IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| **L2** | IA-Mejorado | Adopción escalada (50%+), automatización integral |
| **L3** | IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| **L4** | Agéntico | Integración total (90%+), multi-agente, auto-reparación |

---

## 3. Capacidad 2.1 — Automatización de Pipeline CI/CD

### Q1. ¿Qué tan automatizado está su pipeline CI/CD?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa el nivel de automatización y herramientas usadas:**

> _Respuesta:_

### Q2. ¿Cuál es el tiempo promedio de build?

| ☐ >1 hora | ☐ 30–60 min | ☐ 15–30 min | ☐ 5–15 min | ☐ <5 min |
|-----------|-------------|-------------|------------|---------|

**\* Informe el tiempo exacto promedio de build en minutos:**

> _Respuesta:_

### Q3. ¿Con qué frecuencia se activan los builds?

| ☐ Semanal | ☐ Diario | ☐ Múltiples/día | ☐ Por commit | ☐ On-demand |
|-----------|----------|-----------------|-------------|------------|

**\* Informe el número aproximado de builds por día/semana:**

> _Respuesta:_

### Q4. ¿Las configuraciones del pipeline se gestionan como código?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste las herramientas CI/CD usadas (GitHub Actions, Azure DevOps, etc.):**

> _Respuesta:_

---

## 4. Capacidad 2.2 — Escaneo de Seguridad y DevSecOps

### Q5. ¿Los escaneos de seguridad están integrados en CI/CD?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste herramientas de escaneo de seguridad (SAST, DAST, SCA):**

> _Respuesta:_

### Q6. ¿Cómo se priorizan las vulnerabilidades?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa el proceso de triage y SLAs:**

> _Respuesta:_

### Q7. ¿Cuál es el tiempo promedio para remediar vulnerabilidades críticas?

| ☐ >30 días | ☐ 15–30 días | ☐ 7–15 días | ☐ 1–7 días | ☐ <24 horas |
|-----------|-------------|-------------|-----------|------------|

**\* Informe el tiempo exacto promedio de remediación:**

> _Respuesta:_

### Q8. ¿La verificación de compliance está automatizada?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste frameworks de compliance y herramientas usadas:**

> _Respuesta:_

---

## 5. Capacidad 2.3 — Gestión de Releases y Despliegue

### Q9. ¿Cuál es su frecuencia de despliegue?

| ☐ Mensual | ☐ Semanal | ☐ Diario | ☐ Múltiples/día | ☐ On-demand |
|-----------|-----------|----------|-----------------|------------|

**\* Informe el número exacto de despliegues por semana/mes:**

> _Respuesta:_

### Q10. ¿Cómo se gestionan y orquestan los releases?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa el proceso de release y aprobaciones:**

> _Respuesta:_

### Q11. ¿Se usan feature flags para rollouts controlados?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste herramientas de feature flags y porcentaje de uso:**

> _Respuesta:_

### Q12. ¿Cuál es la tasa de fallo de cambios?

| ☐ >30% | ☐ 15–30% | ☐ 5–15% | ☐ 1–5% | ☐ <1% |
|---------|----------|---------|--------|-------|

**\* Informe la tasa exacta de fallo de cambios:**

> _Respuesta:_

---

## 6. Capacidad 2.4 — Observabilidad y Gestión de Incidentes

### Q13. ¿Qué tan completa es su cobertura de monitoreo?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa herramientas de monitoreo y porcentaje de cobertura:**

> _Respuesta:_

### Q14. ¿Cuál es el Tiempo Medio de Recuperación (MTTR)?

| ☐ >1 semana | ☐ 1–7 días | ☐ 1–24 horas | ☐ 1–4 horas | ☐ <1 hora |
|-------------|-----------|-------------|------------|---------|

**\* Informe el MTTR exacto promedio:**

> _Respuesta:_

### Q15. ¿El tracing distribuido está implementado?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste herramientas de tracing (Jaeger, Zipkin, App Insights, etc.):**

> _Respuesta:_

### Q16. ¿Cómo se maneja la respuesta a incidentes?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa el proceso de respuesta a incidentes y rotación de guardia:**

> _Respuesta:_

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
