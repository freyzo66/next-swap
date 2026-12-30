
import {
  giwaSepoliaAutoRouteDeployment
} from "@ammora-protocol/sdk";

const deployment = giwaSepoliaAutoRouteDeployment;

if (!deployment) {
  throw new Error("Ammora deployment not found");
}

if (deployment.chain.id !== 91342) {
  throw new Error("Wrong network. GIWA Sepolia required.");
}

console.log("NEXT - AMMORA DEPLOYMENT CHECK");
console.log("Network:", deployment.chain.id);
console.log("Deployment keys:", Object.keys(deployment));
console.log("Contracts:");

console.log(
  JSON.stringify(deployment.contracts, null, 2)
);

console.log("Read-only deployment check completed.");
