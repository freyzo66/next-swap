
import {
  giwaSepoliaAutoRouteDeployment,
  giwaSepoliaTokenLockDeployment
} from "@ammora-protocol/sdk";

const deployment = giwaSepoliaAutoRouteDeployment;

if (deployment.chain.id !== 91342) {
  throw new Error("GIWA Sepolia required");
}

if (deployment.contracts.launch.protocolVersion !== 4) {
  throw new Error("V4 Launch deployment required");
}

console.log("NEXT - AMMORA DEPLOYMENT CHECK");
console.log("Chain:", deployment.chain.id);
console.log(
  "Config registry:",
  deployment.contracts.launch.configRegistry
);
console.log(
  "Launch factory:",
  deployment.contracts.launch.factory
);
console.log(
  "Token lock deployment:",
  giwaSepoliaTokenLockDeployment
);

console.log("Read-only check completed.");
