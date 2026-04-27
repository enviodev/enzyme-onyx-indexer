import { AccountERC20TrackerFactory } from "generated";

AccountERC20TrackerFactory.ImplementationSet.handler(async ({ event, context }) => {
  context.AccountERC20TrackerFactory_ImplementationSet.set({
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

AccountERC20TrackerFactory.ProxyDeployed.contractRegister(({ event, context }) => {
  context.addAccountERC20Tracker(event.params.proxy);
});

AccountERC20TrackerFactory.ProxyDeployed.handler(async ({ event, context }) => {
  context.AccountERC20TrackerFactory_ProxyDeployed.set({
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
