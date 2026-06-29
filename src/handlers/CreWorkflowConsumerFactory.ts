import { indexer } from "envio";

indexer.onEvent({ contract: "CreWorkflowConsumerFactory", event: "ImplementationSet" }, async ({ event, context }) => {
  context.CreWorkflowConsumerFactory_ImplementationSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    implementation: event.params.implementation,
  });
});

indexer.contractRegister({ contract: "CreWorkflowConsumerFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
  context.chain.CreWorkflowConsumer.add(event.params.proxy);
});

indexer.onEvent({ contract: "CreWorkflowConsumerFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
  context.CreWorkflowConsumerFactory_ProxyDeployed.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    proxy: event.params.proxy,
    shares: event.params.shares,
  });
});
