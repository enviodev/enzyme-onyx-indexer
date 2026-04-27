import { ERC7540LikeDepositQueue } from "generated";

ERC7540LikeDepositQueue.AllowedControllerAdded.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_AllowedControllerAdded.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    controller: event.params.controller,
  });
});

ERC7540LikeDepositQueue.AllowedControllerRemoved.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_AllowedControllerRemoved.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    controller: event.params.controller,
  });
});

ERC7540LikeDepositQueue.AssetSet.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_AssetSet.set({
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

ERC7540LikeDepositQueue.Deposit.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_Deposit.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    sender: event.params.sender,
    owner: event.params.owner,
    assets: event.params.assets,
    shares: event.params.shares,
  });
});

ERC7540LikeDepositQueue.DepositControllerExternalAllowlistSet.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositControllerExternalAllowlistSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    allowlist: event.params.allowlist,
  });
});

ERC7540LikeDepositQueue.DepositMinRequestDurationSet.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositMinRequestDurationSet.set({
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

ERC7540LikeDepositQueue.DepositRequest.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRequest.set({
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
    assets: event.params.assets,
  });
});

ERC7540LikeDepositQueue.DepositRequestCanceled.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRequestCanceled.set({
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

ERC7540LikeDepositQueue.DepositRequestExecuted.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRequestExecuted.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    requestId: event.params.requestId,
    sharesAmount: event.params.sharesAmount,
  });
});

ERC7540LikeDepositQueue.DepositRequestReferred.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRequestReferred.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    requestId: event.params.requestId,
    referrer: event.params.referrer,
  });
});

ERC7540LikeDepositQueue.DepositRestrictionSet.handler(async ({ event, context }) => {
  context.ERC7540LikeDepositQueue_DepositRestrictionSet.set({
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    chainId: event.chainId,
    blockNumber: event.block.number,
    blockTimestamp: BigInt(event.block.timestamp),
    txHash: event.transaction.hash,
    logIndex: event.logIndex,
    srcAddress: event.srcAddress,
    restriction: event.params.restriction,
  });
});
