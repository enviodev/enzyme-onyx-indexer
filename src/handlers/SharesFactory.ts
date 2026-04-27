import { SharesFactory } from "generated";

SharesFactory.ImplementationSet.handler(async ({ event, context }) => {
  context.SharesFactory_ImplementationSet.set({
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

SharesFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addShares(event.params.proxy);
});

SharesFactory.ProxyDeployed.handler(async ({ event, context }) => {
  context.SharesFactory_ProxyDeployed.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    proxy: event.params.proxy,
  });
});
