
import {
  giwaSepoliaAutoRouteDeployment,
  giwaSepoliaTokenLockDeployment
} from "@ammora-protocol/sdk";

const deployment = giwaSepoliaAutoRouteDeployment;

if (deployment.chain.id !== 91342) {
  throw new Error("Wrong network: GIWA Sepolia required");
}

if (deployment.contracts.launch.protocolVersion !== 4) {
  throw new Error("V4 Launch deployment required");
}

console.log("NEXT DEPLOYMENT CHECK");
console.log("---------------------");

console.log("Network:", deployment.chain.id);
console.log(
  "Config Registry:",
  deployment.contracts.launch.configRegistry
);
console.log(
  "Launch Factory:",
  deployment.contracts.launch.factory
);

console.log(
  "Token Lock Deployment:",
  giwaSepoliaTokenLockDeployment
);

console.log("DEPLOYMENT CHECK SUCCESS");
