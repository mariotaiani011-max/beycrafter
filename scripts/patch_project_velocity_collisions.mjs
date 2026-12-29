import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const file = "www/project_velocity.html";
let html = readFileSync(file, "utf8");

if (html.includes("damageLevel:this.damageLevel") && html.includes("hx:.42,hz:.42")) {
  console.log("Project Velocity collision upgrade is already applied.");
  process.exit(0);
}

function replaceOnce(before, after, label) {
  const count = html.split(before).length - 1;
  if (count !== 1) throw new Error(`${label}: expected exactly one match, found ${count}`);
  html = html.replace(before, after);
}

// Tree trunks are now solid obstacles, not just decorative meshes.
replaceOnce(
  "n.position.set(r,s+e+.4,o),n.castShadow=!0,c.add(n)}}else if(d===`alpine_ridge`)",
  "n.position.set(r,s+e+.4,o),n.castShadow=!0,c.add(n),l.push({x:r,z:o,hx:.42,hz:.42,maxY:s+e})}}else if(d===`alpine_ridge`)",
  "coastline palm trunks"
);
replaceOnce(
  "n.position.set(r,s+3+e*.5,o),n.castShadow=!0,c.add(t,n)}else{",
  "n.position.set(r,s+3+e*.5,o),n.castShadow=!0,c.add(t,n),l.push({x:r,z:o,hx:.46,hz:.46,maxY:s+e+1})}else{",
  "alpine tree trunks"
);
replaceOnce(
  "e.position.set(r,s+2.3,o),c.add(e)}}else if(f>.82)",
  "e.position.set(r,s+2.3,o),c.add(e),l.push({x:r,z:o,hx:.34,hz:.34,maxY:s+4.6})}}else if(f>.82)",
  "desert palm trunks"
);
replaceOnce(
  "n.position.set(r,s+e+1.4,o),n.castShadow=!0,c.add(t,n)}}this.worldGroup.add(c)",
  "n.position.set(r,s+e+1.4,o),n.castShadow=!0,c.add(t,n),l.push({x:r,z:o,hx:.38,hz:.38,maxY:s+e+2})}}this.worldGroup.add(c)",
  "woodland tree trunks"
);

// Track cumulative impact damage and expose it to the renderer.
replaceOnce(
  "lastCollisionIntensity=0;driftScoreCurrent=0;",
  "lastCollisionIntensity=0;damageLevel=0;driftScoreCurrent=0;",
  "damage state"
);
replaceOnce(
  "i<0&&(this.lastCollisionIntensity=Math.max(this.lastCollisionIntensity,Math.min(1,Math.abs(i)/22)),this.velocity.x-=1.38*i*n,this.velocity.z-=1.38*i*r,this.velocity.multiplyScalar(.82))",
  "i<0&&(this.lastCollisionIntensity=Math.max(this.lastCollisionIntensity,Math.min(1,Math.abs(i)/22)),this.damageLevel=Math.min(1,this.damageLevel+Math.min(1,Math.abs(i)/22)*.11),this.velocity.x-=1.38*i*n,this.velocity.z-=1.38*i*r,this.velocity.multiplyScalar(.82))",
  "impact damage accumulation"
);
replaceOnce(
  "damageLevel:0}}},o7={",
  "damageLevel:this.damageLevel}}},o7={",
  "damage telemetry"
);

// Nearby traffic and race opponents now participate in the player's collision pass.
replaceOnce(
  "this.renderEngine.chunks.activeObstacles),this.rapier?.step()",
  "this.renderEngine.chunks.activeObstacles.concat(this.ai.getTrafficSnapshots().map(e=>({x:e.position.x,z:e.position.z,hx:2.15,hz:2.15,maxY:e.position.y+1.25})),this.ai.getOpponentSnapshots().map(e=>({x:e.position.x,z:e.position.z,hx:2.15,hz:2.15,maxY:e.position.y+1.25}))),this.rapier?.step()",
  "traffic and opponent collisions"
);

// Deform the visible body shell subtly as damage accumulates; wheel rigs remain independent.
replaceOnce(
  "this.playerRig.bodyGroup.rotation.set(r.pitchRad,0,r.rollRad);for(let e=0;e<4;e++)",
  "this.playerRig.bodyGroup.rotation.set(r.pitchRad,0,r.rollRad),this.playerRig.bodyGroup.scale.set(1-r.damageLevel*.025,1-r.damageLevel*.02,1-r.damageLevel*.04);for(let e=0;e<4;e++)",
  "visible body deformation"
);

writeFileSync(file, html);
const moduleStart = html.indexOf('<script type="module" crossorigin>');
if (moduleStart < 0) throw new Error("Could not locate the bundled game module for syntax validation.");
const sourceStart = moduleStart + '<script type="module" crossorigin>'.length;
const sourceEnd = html.indexOf("</script>", sourceStart);
if (sourceEnd < 0) throw new Error("Could not locate the end of the bundled game module.");
writeFileSync("/tmp/project-velocity-bundle.mjs", html.slice(sourceStart, sourceEnd));
execFileSync("node", ["--check", "/tmp/project-velocity-bundle.mjs"], { stdio: "inherit" });
console.log("Patched Project Velocity and passed JavaScript syntax validation.");
