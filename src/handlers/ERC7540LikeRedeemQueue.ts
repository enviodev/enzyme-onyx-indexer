import { indexer } from "envio";

indexer.onEvent({ contract: "ERC7540LikeRedeemQueue", event: "AssetSet" }, async ({ event, context }) => {
  context.ERC7540LikeRedeemQueue_AssetSet.set({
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

indexer.onEvent({ contract: "ERC7540LikeRedeemQueue", event: "RedeemMinRequestDurationSet" }, async ({ event, context }) => {
  context.ERC7540LikeRedeemQueue_RedeemMinRequestDurationSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    minRequestDuration: event.params.minRequestDuration,
  });
});

indexer.onEvent({ contract: "ERC7540LikeRedeemQueue", event: "RedeemRequest" }, async ({ event, context }) => {
  context.ERC7540LikeRedeemQueue_RedeemRequest.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    controller: event.params.controller,
    owner: event.params.owner,
    requestId: event.params.requestId,
    sender: event.params.sender,
    shares: event.params.shares,
  });
});

indexer.onEvent({ contract: "ERC7540LikeRedeemQueue", event: "RedeemRequestCanceled" }, async ({ event, context }) => {
  context.ERC7540LikeRedeemQueue_RedeemRequestCanceled.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    requestId: event.params.requestId,
  });
});

indexer.onEvent({ contract: "ERC7540LikeRedeemQueue", event: "RedeemRequestExecuted" }, async ({ event, context }) => {
  context.ERC7540LikeRedeemQueue_RedeemRequestExecuted.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    requestId: event.params.requestId,
    assetAmount: event.params.assetAmount,
  });
});

indexer.onEvent({ contract: "ERC7540LikeRedeemQueue", event: "Withdraw" }, async ({ event, context }) => {
  context.ERC7540LikeRedeemQueue_Withdraw.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    sender: event.params.sender,
    receiver: event.params.receiver,
    owner: event.params.owner,
    assets: event.params.assets,
    shares: event.params.shares,
  });
});
