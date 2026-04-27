import { ERC7540LikeRedeemQueueFactory } from "generated";

ERC7540LikeRedeemQueueFactory.ImplementationSet.handler(async ({ event, context }) => {
  context.ERC7540LikeRedeemQueueFactory_ImplementationSet.set({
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

ERC7540LikeRedeemQueueFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addERC7540LikeRedeemQueue(event.params.proxy);
});

ERC7540LikeRedeemQueueFactory.ProxyDeployed.handler(async ({ event, context }) => {
  context.ERC7540LikeRedeemQueueFactory_ProxyDeployed.set({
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
