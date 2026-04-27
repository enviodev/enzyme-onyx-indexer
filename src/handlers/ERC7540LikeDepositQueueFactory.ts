import { ERC7540LikeDepositQueueFactory } from "generated";

ERC7540LikeDepositQueueFactory.ImplementationSet.handler(async ({ event, context }) => {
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

ERC7540LikeDepositQueueFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addERC7540LikeDepositQueue(event.params.proxy);
});

ERC7540LikeDepositQueueFactory.ProxyDeployed.handler(async ({ event, context }) => {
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
