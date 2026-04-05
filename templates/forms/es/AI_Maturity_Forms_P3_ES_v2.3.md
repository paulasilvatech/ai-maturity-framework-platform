---
title: "AI Maturity Assessment — Pilar 3: Plataforma de Aplicaciones"
description: "Formulario de assessment cubriendo 10 capacidades en Plataforma de Aplicaciones"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "pilar-3", "plataforma-aplicaciones", "forms", "es"]
---

# AI Maturity Assessment — Pilar 3: Plataforma de Aplicaciones

> Formulario de descubrimiento para el Pilar 3 (P3) del AI Maturity Framework, cubriendo arquitectura cloud, platform engineering, MLOps, gobernanza de datos y evaluaciones de estrategia para S2 y S4.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Formato estructurado con frontmatter YAML, TOC, niveles L0–L4 |
| 2.0.0 | 2025-10-15 | Paula Silva | Formulario inicial estructurado con niveles de madurez L0–L4 |

## Table of Contents

- [1. Información del Respondiente](#1-información-del-respondiente)
- [2. Instrucciones](#2-instrucciones)
- [3. Capacidad 3.1 — Arquitectura Cloud e Infraestructura](#3-capacidad-31--arquitectura-cloud-e-infraestructura)
- [4. Capacidad 3.2 — Platform Engineering e IDP](#4-capacidad-32--platform-engineering-e-idp)
- [5. Capacidad 3.3 — Operaciones AI/ML (MLOps)](#5-capacidad-33--operaciones-aiml-mlops)
- [6. Capacidad 3.4 — Gestión de Datos y Gobernanza](#6-capacidad-34--gestión-de-datos-y-gobernanza)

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

## 3. Capacidad 3.1 — Arquitectura Cloud e Infraestructura

### Q1. ¿Qué tan madura es su arquitectura cloud?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa los proveedores cloud y patrón de arquitectura:**

> _Respuesta:_

### Q2. ¿Qué porcentaje de aplicaciones están containerizadas?

| ☐ 0% | ☐ <25% | ☐ 25–50% | ☐ 50–75% | ☐ >75% |
|-------|--------|----------|----------|--------|

**\* Informe el número exacto de apps containerizadas vs total:**

> _Respuesta:_

### Q3. ¿Se usa Kubernetes para orquestación?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste plataformas Kubernetes (AKS, EKS, GKE, etc.) y número de clusters:**

> _Respuesta:_

### Q4. ¿Cómo se gestiona la infraestructura?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Liste herramientas IaC y porcentaje de infraestructura como código:**

> _Respuesta:_

---

## 4. Capacidad 3.2 — Platform Engineering e IDP

### Q5. ¿Tienen una Plataforma Interna de Desarrollador (IDP)?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Describa las herramientas IDP (Backstage, Port, etc.) y capacidades:**

> _Respuesta:_

### Q6. ¿Están definidos golden paths para escenarios comunes?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste los golden paths/templates disponibles:**

> _Respuesta:_

### Q7. ¿Cómo provisionan recursos los desarrolladores?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa el proceso de provisión self-service:**

> _Respuesta:_

### Q8. ¿Cuál es la tasa de adopción de la plataforma?

| ☐ <25% | ☐ 25–50% | ☐ 50–75% | ☐ >75% | ☐ >90% |
|---------|----------|----------|--------|--------|

**\* Informe el número exacto de equipos usando la plataforma:**

> _Respuesta:_

---

## 5. Capacidad 3.3 — Operaciones AI/ML (MLOps)

### Q9. ¿Qué tan maduras son sus prácticas de MLOps?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa las plataformas y herramientas ML usadas:**

> _Respuesta:_

### Q10. ¿Los modelos ML están versionados y rastreados?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste herramientas de registro de modelos y número de modelos en producción:**

> _Respuesta:_

### Q11. ¿Cómo se monitorea el rendimiento de los modelos?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa herramientas de monitoreo y métricas rastreadas:**

> _Respuesta:_

### Q12. ¿Se usan agentes IA en las operaciones?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Describa casos de uso de agentes IA y herramientas:**

> _Respuesta:_

---

## 6. Capacidad 3.4 — Gestión de Datos y Gobernanza

### Q13. ¿Cómo está implementada la gobernanza de datos?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa herramientas y políticas de gobernanza:**

> _Respuesta:_

### Q14. ¿Los controles de calidad de datos están automatizados?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste herramientas de calidad de datos y frecuencia de verificación:**

> _Respuesta:_

### Q15. ¿Se rastrea el linaje de datos?

| ☐ Sí | ☐ Parcial | ☐ No | ☐ Planeado |
|-------|-----------|------|------------|

**\* Liste herramientas de linaje (Purview, DataHub, etc.):**

> _Respuesta:_

### Q16. ¿Cómo se controla el acceso a datos?

| Nivel | Descripción |
|-------|-------------|
| ☐ L0 — Tradicional | Procesos manuales, sin herramientas IA, equipos aislados |
| ☐ L1 — IA-Asistido | Pilotos en curso (<20% adopción), automatización básica |
| ☐ L2 — IA-Mejorado | Adopción escalada (50%+), automatización integral |
| ☐ L3 — IA-Optimizado | Adopción amplia (75%+), agentes IA para tareas complejas |
| ☐ L4 — Agéntico | Integración total (90%+), multi-agente, auto-reparación |

**\* Describa mecanismos de control de acceso y procesos de auditoría:**

> _Respuesta:_

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
