import { indexer } from "envio";

indexer.onEvent({ contract: "ERC7540LikeDepositQueueFactory", event: "ImplementationSet" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueueFactory_ImplementationSet.set({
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

indexer.contractRegister({ contract: "ERC7540LikeDepositQueueFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
  context.chain.ERC7540LikeDepositQueue.add(event.params.proxy);
});

indexer.onEvent({ contract: "ERC7540LikeDepositQueueFactory", event: "ProxyDeployed" }, async ({ event, context }) => {
  context.ERC7540LikeDepositQueueFactory_ProxyDeployed.set({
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
