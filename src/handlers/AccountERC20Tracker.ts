import { indexer } from "envio";

indexer.onEvent({ contract: "AccountERC20Tracker", event: "AccountSet" }, async ({ event, context }) => {
  context.AccountERC20Tracker_AccountSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    account: event.params.account,
  });
});

indexer.onEvent({ contract: "AccountERC20Tracker", event: "AssetAdded" }, async ({ event, context }) => {
  context.AccountERC20Tracker_AssetAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    asset: event.params.asset,
  });
});

indexer.onEvent({ contract: "AccountERC20Tracker", event: "AssetRemoved" }, async ({ event, context }) => {
  context.AccountERC20Tracker_AssetRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    asset: event.params.asset,
  });
});
