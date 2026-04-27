import { ERC7540LikeRedeemQueue } from "generated";

ERC7540LikeRedeemQueue.AssetSet.handler(async ({ event, context }) => {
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

ERC7540LikeRedeemQueue.RedeemMinRequestDurationSet.handler(async ({ event, context }) => {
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

ERC7540LikeRedeemQueue.RedeemRequest.handler(async ({ event, context }) => {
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

ERC7540LikeRedeemQueue.RedeemRequestCanceled.handler(async ({ event, context }) => {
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

ERC7540LikeRedeemQueue.RedeemRequestExecuted.handler(async ({ event, context }) => {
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

ERC7540LikeRedeemQueue.Withdraw.handler(async ({ event, context }) => {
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
