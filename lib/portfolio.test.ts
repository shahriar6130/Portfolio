import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  filterProjectsByStatus,
  getProjectBySlug,
  getProjectCounts,
} from './portfolio-data';
import {
  clamp01,
  computeReactorOffsets,
  dampValue,
  isSoftwareWebGLRendererName,
} from './reactor-kinematics';
import { validateContactPayload } from './contact-validation';

test('project filtering accurately separates Completed, In Progress, and Experiment items', () => {
  const all = filterProjectsByStatus(PROJECTS, 'All');
  assert.equal(all.length, PROJECTS.length);

  const completed = filterProjectsByStatus(PROJECTS, 'Completed');
  assert.ok(completed.length > 0);
  assert.ok(completed.every((p) => p.status === 'Completed'));

  const inProgress = filterProjectsByStatus(PROJECTS, 'In Progress');
  assert.ok(inProgress.length > 0);
  assert.ok(inProgress.every((p) => p.status === 'In Progress'));

  const experiments = filterProjectsByStatus(PROJECTS, 'Experiment');
  assert.ok(experiments.length > 0);
  assert.ok(experiments.every((p) => p.status === 'Experiment'));

  const counts = getProjectCounts(PROJECTS);
  assert.equal(
    counts.Completed + counts['In Progress'] + counts.Experiment,
    counts.All
  );
});

test('case study lookup resolves existing slugs and returns undefined for unknown slugs', () => {
  const reactor = getProjectBySlug('mark-ix-mechanical-reactor');
  assert.ok(reactor);
  assert.equal(reactor.code, 'PRJ-01');
  assert.equal(getProjectBySlug('non-existent-slug'), undefined);
});

test('reactor kinematics clamp inputs, suppress parallax in reduced-motion, and separate layers when exploded', () => {
  assert.equal(clamp01(-5), 0);
  assert.equal(clamp01(4), 1);
  assert.equal(clamp01(Number.NaN), 0);

  const nominal = computeReactorOffsets({
    scrollProgress: 0,
    pointerX: 0.5,
    pointerY: -0.5,
    explodedFactor: 0,
    reducedMotion: false,
  });

  const exploded = computeReactorOffsets({
    scrollProgress: 0,
    pointerX: 0.5,
    pointerY: -0.5,
    explodedFactor: 1,
    reducedMotion: false,
  });

  assert.ok(exploded.innerCoreZ > nominal.innerCoreZ);
  assert.ok(exploded.outerHousingZ < nominal.outerHousingZ);
  assert.ok(nominal.cameraZ >= 6);
  assert.ok(exploded.cameraX > nominal.cameraX);
  assert.ok(nominal.parallaxRotY > 0);

  const reduced = computeReactorOffsets({
    scrollProgress: 0.5,
    pointerX: 1,
    pointerY: 1,
    explodedFactor: 0.5,
    reducedMotion: true,
  });
  assert.equal(reduced.parallaxRotX, 0);
  assert.equal(reduced.parallaxRotY, 0);

  const damped = dampValue(0, 10, 6, 0.016);
  assert.ok(damped > 0 && damped < 10);
});

test('software WebGL detector flags SwiftShader and llvmpipe accurately', () => {
  assert.equal(isSoftwareWebGLRendererName('Google SwiftShader'), true);
  assert.equal(isSoftwareWebGLRendererName('llvmpipe (LLVM 15.0.7, 256 bits)'), true);
  assert.equal(isSoftwareWebGLRendererName('ANGLE (Apple, Apple M2 Pro, OpenGL 4.1)'), false);
});

test('contact validation rejects incomplete submissions and accepts valid payloads', () => {
  const invalid = validateContactPayload({
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactPayload({
    name: '  Elena Vance  ',
    email: 'elena@engineering.org',
    subject: 'Senior Frontend Architecture Role',
    message: 'We reviewed your Mark IX WebGL architecture and would like to schedule a technical call.',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.sanitized.name, 'Elena Vance');
  assert.deepEqual(valid.errors, {});
});
