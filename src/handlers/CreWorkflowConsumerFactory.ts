import { CreWorkflowConsumerFactory } from "generated";

CreWorkflowConsumerFactory.ImplementationSet.handler(async ({ event, context }) => {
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

CreWorkflowConsumerFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addCreWorkflowConsumer(event.params.proxy);
});

CreWorkflowConsumerFactory.ProxyDeployed.handler(async ({ event, context }) => {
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
