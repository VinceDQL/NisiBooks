## Run 18 — Gradle failure log

```
C/C++: clang++: error: linker command failed with exit code 1 (use -v to see invocation)
C/C++: ninja: build stopped: subcommand failed.

[Incubating] Problems report is available at: file:///home/runner/work/NisiBooks/NisiBooks/android/build/reports/problems/problems-report.html

FAILURE: Build failed with an exception.

* What went wrong:
Execution failed for task ':mathnotes_mobile-ink:buildCMakeRelWithDebInfo[arm64-v8a]'.
> com.android.ide.common.process.ProcessException: ninja: Entering directory `/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/.cxx/RelWithDebInfo/682p5567/arm64-v8a'
  [0/2] Re-checking globbed directories...
  [1/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BatchExporter.cpp.o'
  [2/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BackgroundRenderer.cpp.o'
  [3/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DisplayAppearance.cpp.o'
  [4/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ActiveStrokeRenderer.cpp.o'
  [5/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingHistory.cpp.o'
  [6/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserRenderer.cpp.o'
  [7/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingTypes.cpp.o'
  [8/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSelection.cpp.o'
  [9/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ContinuousDocumentPages.cpp.o'
  [10/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o'
  [11/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSerialization.cpp.o'
  [12/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCrayon.cpp.o'
  [13/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCalligraphy.cpp.o'
  [14/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRenderer.cpp.o'
  [15/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ShapeRecognition.cpp.o'
  [16/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineDocument.cpp.o'
  [17/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineEraser.cpp.o'
  [18/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineSelection.cpp.o'
  [19/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngine.cpp.o'
  [20/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineRendering.cpp.o'
  [21/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineTilePreparation.cpp.o'
  [22/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/StrokeSplitter.cpp.o'
  [23/26] Building CXX object CMakeFiles/mobileink.dir/document_bridge.cpp.o
  [24/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineZoomRendering.cpp.o'
  [25/26] Building CXX object CMakeFiles/mobileink.dir/jni_bridge.cpp.o
  [26/26] Linking CXX shared library /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/build/intermediates/cxx/RelWithDebInfo/682p5567/obj/arm64-v8a/libmobileink.so
  FAILED: /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/build/intermediates/cxx/RelWithDebInfo/682p5567/obj/arm64-v8a/libmobileink.so 
  : && /usr/local/lib/android/sdk/ndk/27.1.12297006/toolchains/llvm/prebuilt/linux-x86_64/bin/clang++ --target=aarch64-none-linux-android24 --sysroot=/usr/local/lib/android/sdk/ndk/27.1.12297006/toolchains/llvm/prebuilt/linux-x86_64/sysroot -fPIC -g -DANDROID -fdata-sections -ffunction-sections -funwind-tables -fstack-protector-strong -no-canonical-prefixes -D__BIONIC_NO_PAGE_SIZE_MACRO -D_FORTIFY_SOURCE=2 -Wformat -Werror=format-security  -std=c++17 -frtti -fexceptions -DSK_BUILD_FOR_ANDROID -DON_ANDROID -DONANDROID -O2 -g -DNDEBUG  -Wl,-z,max-page-size=16384 -Wl,--build-id=sha1 -Wl,--no-rosegment -Wl,--no-undefined-version -Wl,--fatal-warnings -Wl,--no-undefined -Qunused-arguments  -Wl,--gc-sections -shared -Wl,-soname,libmobileink.so -o /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/build/intermediates/cxx/RelWithDebInfo/682p5567/obj/arm64-v8a/libmobileink.so 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ActiveStrokeRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BackgroundRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BatchExporter.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ContinuousDocumentPages.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DisplayAppearance.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingHistory.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSelection.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSerialization.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingTypes.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCalligraphy.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCrayon.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ShapeRecognition.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngine.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineDocument.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineEraser.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineRendering.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineSelection.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineTilePreparation.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineZoomRendering.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/StrokeSplitter.cpp.o' CMakeFiles/mobileink.dir/jni_bridge.cpp.o CMakeFiles/mobileink.dir/document_bridge.cpp.o  /home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/libs/android/arm64-v8a/libskia.a  /home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/libs/android/arm64-v8a/libskia.a  -landroid  -llog  -lGLESv2  -lEGL  -ljnigraphics  -latomic -lm && :
  ld.lld: error: undefined symbol: Simplify(SkPath const&)
  >>> referenced by SkPathOps.h:70 (/home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/cpp/skia/include/pathops/SkPathOps.h:70)
  >>>               CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o:(nativedrawing::optimizeNextEraserMask(nativedrawing::EraserMaskOptimizationBatch&))
  
  ld.lld: error: undefined symbol: Op(SkPath const&, SkPath const&, SkPathOp)
  >>> referenced by SkPathOps.h:51 (/home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/cpp/skia/include/pathops/SkPathOps.h:51)
  >>>               CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o:(Op(SkPath const&, SkPath const&, SkPathOp, SkPath*))
  clang++: error: linker command failed with exit code 1 (use -v to see invocation)
  ninja: build stopped: subcommand failed.
  
  C++ build system [build] failed while executing:
      /usr/local/lib/android/sdk/cmake/3.22.1/bin/ninja \
        -C \
        /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/.cxx/RelWithDebInfo/682p5567/arm64-v8a \
        mobileink
    from /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android

* Try:
> Run with --info or --debug option to get more log output.
> Run with --scan to get full insights.
> Get more help at https://help.gradle.org.

* Exception is:
org.gradle.api.tasks.TaskExecutionException: Execution failed for task ':mathnotes_mobile-ink:buildCMakeRelWithDebInfo[arm64-v8a]'.
	at org.gradle.api.internal.tasks.execution.ExecuteActionsTaskExecuter.lambda$executeIfValid$1(ExecuteActionsTaskExecuter.java:130)
	at org.gradle.internal.Try$Failure.ifSuccessfulOrElse(Try.java:293)
	at org.gradle.api.internal.tasks.execution.ExecuteActionsTaskExecuter.executeIfValid(ExecuteActionsTaskExecuter.java:128)
	at org.gradle.api.internal.tasks.execution.ExecuteActionsTaskExecuter.execute(ExecuteActionsTaskExecuter.java:116)
	at org.gradle.api.internal.tasks.execution.ProblemsTaskPathTrackingTaskExecuter.execute(ProblemsTaskPathTrackingTaskExecuter.java:41)
	at org.gradle.api.internal.tasks.execution.FinalizePropertiesTaskExecuter.execute(FinalizePropertiesTaskExecuter.java:46)
	at org.gradle.api.internal.tasks.execution.ResolveTaskExecutionModeExecuter.execute(ResolveTaskExecutionModeExecuter.java:51)
	at org.gradle.api.internal.tasks.execution.SkipTaskWithNoActionsExecuter.execute(SkipTaskWithNoActionsExecuter.java:57)
	at org.gradle.api.internal.tasks.execution.SkipOnlyIfTaskExecuter.execute(SkipOnlyIfTaskExecuter.java:74)
	at org.gradle.api.internal.tasks.execution.CatchExceptionTaskExecuter.execute(CatchExceptionTaskExecuter.java:36)
	at org.gradle.api.internal.tasks.execution.EventFiringTaskExecuter$1.executeTask(EventFiringTaskExecuter.java:77)
	at org.gradle.api.internal.tasks.execution.EventFiringTaskExecuter$1.call(EventFiringTaskExecuter.java:55)
	at org.gradle.api.internal.tasks.execution.EventFiringTaskExecuter$1.call(EventFiringTaskExecuter.java:52)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:210)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:205)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:67)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:167)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.call(DefaultBuildOperationRunner.java:54)
	at org.gradle.api.internal.tasks.execution.EventFiringTaskExecuter.execute(EventFiringTaskExecuter.java:52)
	at org.gradle.execution.plan.LocalTaskNodeExecutor.execute(LocalTaskNodeExecutor.java:42)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$InvokeNodeExecutorsAction.execute(DefaultTaskExecutionGraph.java:331)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$InvokeNodeExecutorsAction.execute(DefaultTaskExecutionGraph.java:318)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$BuildOperationAwareExecutionAction.lambda$execute$0(DefaultTaskExecutionGraph.java:314)
	at org.gradle.internal.operations.CurrentBuildOperationRef.with(CurrentBuildOperationRef.java:85)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$BuildOperationAwareExecutionAction.execute(DefaultTaskExecutionGraph.java:314)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$BuildOperationAwareExecutionAction.execute(DefaultTaskExecutionGraph.java:303)
	at org.gradle.execution.plan.DefaultPlanExecutor$ExecutorWorker.execute(DefaultPlanExecutor.java:459)
	at org.gradle.execution.plan.DefaultPlanExecutor$ExecutorWorker.run(DefaultPlanExecutor.java:376)
	at org.gradle.execution.plan.DefaultPlanExecutor.process(DefaultPlanExecutor.java:111)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph.executeWithServices(DefaultTaskExecutionGraph.java:138)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph.execute(DefaultTaskExecutionGraph.java:123)
	at org.gradle.execution.SelectedTaskExecutionAction.execute(SelectedTaskExecutionAction.java:35)
	at org.gradle.execution.DryRunBuildExecutionAction.execute(DryRunBuildExecutionAction.java:51)
	at org.gradle.execution.BuildOperationFiringBuildWorkerExecutor$ExecuteTasks.call(BuildOperationFiringBuildWorkerExecutor.java:54)
	at org.gradle.execution.BuildOperationFiringBuildWorkerExecutor$ExecuteTasks.call(BuildOperationFiringBuildWorkerExecutor.java:43)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:210)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:205)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:67)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:167)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.call(DefaultBuildOperationRunner.java:54)
	at org.gradle.execution.BuildOperationFiringBuildWorkerExecutor.execute(BuildOperationFiringBuildWorkerExecutor.java:40)
	at org.gradle.internal.build.DefaultBuildLifecycleController.lambda$executeTasks$10(DefaultBuildLifecycleController.java:313)
	at org.gradle.internal.model.StateTransitionController.doTransition(StateTransitionController.java:266)
	at org.gradle.internal.model.StateTransitionController.lambda$tryTransition$8(StateTransitionController.java:177)
	at org.gradle.internal.work.DefaultSynchronizer.withLock(DefaultSynchronizer.java:46)
	at org.gradle.internal.model.StateTransitionController.tryTransition(StateTransitionController.java:177)
	at org.gradle.internal.build.DefaultBuildLifecycleController.executeTasks(DefaultBuildLifecycleController.java:304)
	at org.gradle.internal.build.DefaultBuildWorkGraphController$DefaultBuildWorkGraph.runWork(DefaultBuildWorkGraphController.java:220)
	at org.gradle.internal.work.DefaultWorkerLeaseService.withLocks(DefaultWorkerLeaseService.java:263)
	at org.gradle.internal.work.DefaultWorkerLeaseService.runAsWorkerThread(DefaultWorkerLeaseService.java:127)
	at org.gradle.composite.internal.DefaultBuildController.doRun(DefaultBuildController.java:181)
	at org.gradle.composite.internal.DefaultBuildController.access$000(DefaultBuildController.java:50)
	at org.gradle.composite.internal.DefaultBuildController$BuildOpRunnable.lambda$run$0(DefaultBuildController.java:198)
	at org.gradle.internal.operations.CurrentBuildOperationRef.with(CurrentBuildOperationRef.java:85)
	at org.gradle.composite.internal.DefaultBuildController$BuildOpRunnable.run(DefaultBuildController.java:198)
	at org.gradle.internal.concurrent.ExecutorPolicy$CatchAndRecordFailures.onExecute(ExecutorPolicy.java:64)
	at org.gradle.internal.concurrent.AbstractManagedExecutor$1.run(AbstractManagedExecutor.java:48)
Caused by: org.gradle.internal.UncheckedException: com.android.ide.common.process.ProcessException: ninja: Entering directory `/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/.cxx/RelWithDebInfo/682p5567/arm64-v8a'
[0/2] Re-checking globbed directories...
[1/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BatchExporter.cpp.o'
[2/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BackgroundRenderer.cpp.o'
[3/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DisplayAppearance.cpp.o'
[4/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ActiveStrokeRenderer.cpp.o'
[5/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingHistory.cpp.o'
[6/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserRenderer.cpp.o'
[7/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingTypes.cpp.o'
[8/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSelection.cpp.o'
[9/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ContinuousDocumentPages.cpp.o'
[10/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o'
[11/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSerialization.cpp.o'
[12/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCrayon.cpp.o'
[13/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCalligraphy.cpp.o'
[14/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRenderer.cpp.o'
[15/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ShapeRecognition.cpp.o'
[16/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineDocument.cpp.o'
[17/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineEraser.cpp.o'
[18/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineSelection.cpp.o'
[19/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngine.cpp.o'
[20/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineRendering.cpp.o'
[21/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineTilePreparation.cpp.o'
[22/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/StrokeSplitter.cpp.o'
[23/26] Building CXX object CMakeFiles/mobileink.dir/document_bridge.cpp.o
[24/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineZoomRendering.cpp.o'
[25/26] Building CXX object CMakeFiles/mobileink.dir/jni_bridge.cpp.o
[26/26] Linking CXX shared library /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/build/intermediates/cxx/RelWithDebInfo/682p5567/obj/arm64-v8a/libmobileink.so
FAILED: /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/build/intermediates/cxx/RelWithDebInfo/682p5567/obj/arm64-v8a/libmobileink.so 
: && /usr/local/lib/android/sdk/ndk/27.1.12297006/toolchains/llvm/prebuilt/linux-x86_64/bin/clang++ --target=aarch64-none-linux-android24 --sysroot=/usr/local/lib/android/sdk/ndk/27.1.12297006/toolchains/llvm/prebuilt/linux-x86_64/sysroot -fPIC -g -DANDROID -fdata-sections -ffunction-sections -funwind-tables -fstack-protector-strong -no-canonical-prefixes -D__BIONIC_NO_PAGE_SIZE_MACRO -D_FORTIFY_SOURCE=2 -Wformat -Werror=format-security  -std=c++17 -frtti -fexceptions -DSK_BUILD_FOR_ANDROID -DON_ANDROID -DONANDROID -O2 -g -DNDEBUG  -Wl,-z,max-page-size=16384 -Wl,--build-id=sha1 -Wl,--no-rosegment -Wl,--no-undefined-version -Wl,--fatal-warnings -Wl,--no-undefined -Qunused-arguments  -Wl,--gc-sections -shared -Wl,-soname,libmobileink.so -o /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/build/intermediates/cxx/RelWithDebInfo/682p5567/obj/arm64-v8a/libmobileink.so 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ActiveStrokeRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BackgroundRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BatchExporter.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ContinuousDocumentPages.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DisplayAppearance.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingHistory.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSelection.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSerialization.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingTypes.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCalligraphy.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCrayon.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ShapeRecognition.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngine.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineDocument.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineEraser.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineRendering.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineSelection.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineTilePreparation.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineZoomRendering.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/StrokeSplitter.cpp.o' CMakeFiles/mobileink.dir/jni_bridge.cpp.o CMakeFiles/mobileink.dir/document_bridge.cpp.o  /home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/libs/android/arm64-v8a/libskia.a  /home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/libs/android/arm64-v8a/libskia.a  -landroid  -llog  -lGLESv2  -lEGL  -ljnigraphics  -latomic -lm && :
ld.lld: error: undefined symbol: Simplify(SkPath const&)
>>> referenced by SkPathOps.h:70 (/home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/cpp/skia/include/pathops/SkPathOps.h:70)
>>>               CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o:(nativedrawing::optimizeNextEraserMask(nativedrawing::EraserMaskOptimizationBatch&))

ld.lld: error: undefined symbol: Op(SkPath const&, SkPath const&, SkPathOp)
>>> referenced by SkPathOps.h:51 (/home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/cpp/skia/include/pathops/SkPathOps.h:51)
>>>               CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o:(Op(SkPath const&, SkPath const&, SkPathOp, SkPath*))
clang++: error: linker command failed with exit code 1 (use -v to see invocation)
ninja: build stopped: subcommand failed.

C++ build system [build] failed while executing:
    /usr/local/lib/android/sdk/cmake/3.22.1/bin/ninja \
      -C \
      /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/.cxx/RelWithDebInfo/682p5567/arm64-v8a \
      mobileink
  from /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android
	at org.gradle.internal.UncheckedException.throwAsUncheckedException(UncheckedException.java:69)
	at org.gradle.internal.UncheckedException.throwAsUncheckedException(UncheckedException.java:42)
	at org.gradle.internal.reflect.JavaMethod.invoke(JavaMethod.java:128)
	at org.gradle.api.internal.project.taskfactory.StandardTaskAction.doExecute(StandardTaskAction.java:58)
	at org.gradle.api.internal.project.taskfactory.StandardTaskAction.execute(StandardTaskAction.java:51)
	at org.gradle.api.internal.project.taskfactory.StandardTaskAction.execute(StandardTaskAction.java:29)
	at org.gradle.api.internal.tasks.execution.TaskExecution$3.run(TaskExecution.java:244)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$1.execute(DefaultBuildOperationRunner.java:30)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$1.execute(DefaultBuildOperationRunner.java:27)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:67)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:167)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.run(DefaultBuildOperationRunner.java:48)
	at org.gradle.api.internal.tasks.execution.TaskExecution.executeAction(TaskExecution.java:229)
	at org.gradle.api.internal.tasks.execution.TaskExecution.executeActions(TaskExecution.java:212)
	at org.gradle.api.internal.tasks.execution.TaskExecution.executeWithPreviousOutputFiles(TaskExecution.java:195)
	at org.gradle.api.internal.tasks.execution.TaskExecution.execute(TaskExecution.java:162)
	at org.gradle.internal.execution.steps.ExecuteStep.executeInternal(ExecuteStep.java:105)
	at org.gradle.internal.execution.steps.ExecuteStep.access$000(ExecuteStep.java:44)
	at org.gradle.internal.execution.steps.ExecuteStep$1.call(ExecuteStep.java:59)
	at org.gradle.internal.execution.steps.ExecuteStep$1.call(ExecuteStep.java:56)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:210)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:205)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:67)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:167)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.call(DefaultBuildOperationRunner.java:54)
	at org.gradle.internal.execution.steps.ExecuteStep.execute(ExecuteStep.java:56)
	at org.gradle.internal.execution.steps.ExecuteStep.execute(ExecuteStep.java:44)
	at org.gradle.internal.execution.steps.CancelExecutionStep.execute(CancelExecutionStep.java:42)
	at org.gradle.internal.execution.steps.TimeoutStep.executeWithoutTimeout(TimeoutStep.java:75)
	at org.gradle.internal.execution.steps.TimeoutStep.execute(TimeoutStep.java:55)
	at org.gradle.internal.execution.steps.PreCreateOutputParentsStep.execute(PreCreateOutputParentsStep.java:50)
	at org.gradle.internal.execution.steps.PreCreateOutputParentsStep.execute(PreCreateOutputParentsStep.java:28)
	at org.gradle.internal.execution.steps.RemovePreviousOutputsStep.execute(RemovePreviousOutputsStep.java:67)
	at org.gradle.internal.execution.steps.RemovePreviousOutputsStep.execute(RemovePreviousOutputsStep.java:37)
	at org.gradle.internal.execution.steps.BroadcastChangingOutputsStep.execute(BroadcastChangingOutputsStep.java:61)
	at org.gradle.internal.execution.steps.BroadcastChangingOutputsStep.execute(BroadcastChangingOutputsStep.java:26)
	at org.gradle.internal.execution.steps.CaptureOutputsAfterExecutionStep.execute(CaptureOutputsAfterExecutionStep.java:69)
	at org.gradle.internal.execution.steps.CaptureOutputsAfterExecutionStep.execute(CaptureOutputsAfterExecutionStep.java:46)
	at org.gradle.internal.execution.steps.ResolveInputChangesStep.execute(ResolveInputChangesStep.java:40)
	at org.gradle.internal.execution.steps.ResolveInputChangesStep.execute(ResolveInputChangesStep.java:29)
	at org.gradle.internal.execution.steps.BuildCacheStep.executeWithoutCache(BuildCacheStep.java:189)
	at org.gradle.internal.execution.steps.BuildCacheStep.lambda$execute$1(BuildCacheStep.java:75)
	at org.gradle.internal.Either$Right.fold(Either.java:175)
	at org.gradle.internal.execution.caching.CachingState.fold(CachingState.java:62)
	at org.gradle.internal.execution.steps.BuildCacheStep.execute(BuildCacheStep.java:73)
	at org.gradle.internal.execution.steps.BuildCacheStep.execute(BuildCacheStep.java:48)
	at org.gradle.internal.execution.steps.StoreExecutionStateStep.execute(StoreExecutionStateStep.java:46)
	at org.gradle.internal.execution.steps.StoreExecutionStateStep.execute(StoreExecutionStateStep.java:35)
	at org.gradle.internal.execution.steps.SkipUpToDateStep.executeBecause(SkipUpToDateStep.java:75)
	at org.gradle.internal.execution.steps.SkipUpToDateStep.lambda$execute$2(SkipUpToDateStep.java:53)
	at org.gradle.internal.execution.steps.SkipUpToDateStep.execute(SkipUpToDateStep.java:53)
	at org.gradle.internal.execution.steps.SkipUpToDateStep.execute(SkipUpToDateStep.java:35)
	at org.gradle.internal.execution.steps.legacy.MarkSnapshottingInputsFinishedStep.execute(MarkSnapshottingInputsFinishedStep.java:37)
	at org.gradle.internal.execution.steps.legacy.MarkSnapshottingInputsFinishedStep.execute(MarkSnapshottingInputsFinishedStep.java:27)
	at org.gradle.internal.execution.steps.ResolveIncrementalCachingStateStep.executeDelegate(ResolveIncrementalCachingStateStep.java:49)
	at org.gradle.internal.execution.steps.ResolveIncrementalCachingStateStep.executeDelegate(ResolveIncrementalCachingStateStep.java:27)
	at org.gradle.internal.execution.steps.AbstractResolveCachingStateStep.execute(AbstractResolveCachingStateStep.java:71)
	at org.gradle.internal.execution.steps.AbstractResolveCachingStateStep.execute(AbstractResolveCachingStateStep.java:39)
	at org.gradle.internal.execution.steps.ResolveChangesStep.execute(ResolveChangesStep.java:65)
	at org.gradle.internal.execution.steps.ResolveChangesStep.execute(ResolveChangesStep.java:36)
	at org.gradle.internal.execution.steps.ValidateStep.execute(ValidateStep.java:107)
	at org.gradle.internal.execution.steps.ValidateStep.execute(ValidateStep.java:56)
	at org.gradle.internal.execution.steps.AbstractCaptureStateBeforeExecutionStep.execute(AbstractCaptureStateBeforeExecutionStep.java:64)
	at org.gradle.internal.execution.steps.AbstractCaptureStateBeforeExecutionStep.execute(AbstractCaptureStateBeforeExecutionStep.java:43)
	at org.gradle.internal.execution.steps.AbstractSkipEmptyWorkStep.executeWithNonEmptySources(AbstractSkipEmptyWorkStep.java:125)
	at org.gradle.internal.execution.steps.AbstractSkipEmptyWorkStep.execute(AbstractSkipEmptyWorkStep.java:56)
	at org.gradle.internal.execution.steps.AbstractSkipEmptyWorkStep.execute(AbstractSkipEmptyWorkStep.java:36)
	at org.gradle.internal.execution.steps.legacy.MarkSnapshottingInputsStartedStep.execute(MarkSnapshottingInputsStartedStep.java:38)
	at org.gradle.internal.execution.steps.LoadPreviousExecutionStateStep.execute(LoadPreviousExecutionStateStep.java:36)
	at org.gradle.internal.execution.steps.LoadPreviousExecutionStateStep.execute(LoadPreviousExecutionStateStep.java:23)
	at org.gradle.internal.execution.steps.HandleStaleOutputsStep.execute(HandleStaleOutputsStep.java:75)
	at org.gradle.internal.execution.steps.HandleStaleOutputsStep.execute(HandleStaleOutputsStep.java:41)
	at org.gradle.internal.execution.steps.AssignMutableWorkspaceStep.lambda$execute$0(AssignMutableWorkspaceStep.java:35)
	at org.gradle.api.internal.tasks.execution.TaskExecution$4.withWorkspace(TaskExecution.java:289)
	at org.gradle.internal.execution.steps.AssignMutableWorkspaceStep.execute(AssignMutableWorkspaceStep.java:31)
	at org.gradle.internal.execution.steps.AssignMutableWorkspaceStep.execute(AssignMutableWorkspaceStep.java:22)
	at org.gradle.internal.execution.steps.ChoosePipelineStep.execute(ChoosePipelineStep.java:40)
	at org.gradle.internal.execution.steps.ChoosePipelineStep.execute(ChoosePipelineStep.java:23)
	at org.gradle.internal.execution.steps.ExecuteWorkBuildOperationFiringStep.lambda$execute$2(ExecuteWorkBuildOperationFiringStep.java:67)
	at org.gradle.internal.execution.steps.ExecuteWorkBuildOperationFiringStep.execute(ExecuteWorkBuildOperationFiringStep.java:67)
	at org.gradle.internal.execution.steps.ExecuteWorkBuildOperationFiringStep.execute(ExecuteWorkBuildOperationFiringStep.java:39)
	at org.gradle.internal.execution.steps.IdentityCacheStep.execute(IdentityCacheStep.java:46)
	at org.gradle.internal.execution.steps.IdentityCacheStep.execute(IdentityCacheStep.java:34)
	at org.gradle.internal.execution.steps.IdentifyStep.execute(IdentifyStep.java:48)
	at org.gradle.internal.execution.steps.IdentifyStep.execute(IdentifyStep.java:35)
	at org.gradle.internal.execution.impl.DefaultExecutionEngine$1.execute(DefaultExecutionEngine.java:64)
	at org.gradle.api.internal.tasks.execution.ExecuteActionsTaskExecuter.executeIfValid(ExecuteActionsTaskExecuter.java:127)
	at org.gradle.api.internal.tasks.execution.ExecuteActionsTaskExecuter.execute(ExecuteActionsTaskExecuter.java:116)
	at org.gradle.api.internal.tasks.execution.ProblemsTaskPathTrackingTaskExecuter.execute(ProblemsTaskPathTrackingTaskExecuter.java:41)
	at org.gradle.api.internal.tasks.execution.FinalizePropertiesTaskExecuter.execute(FinalizePropertiesTaskExecuter.java:46)
	at org.gradle.api.internal.tasks.execution.ResolveTaskExecutionModeExecuter.execute(ResolveTaskExecutionModeExecuter.java:51)
	at org.gradle.api.internal.tasks.execution.SkipTaskWithNoActionsExecuter.execute(SkipTaskWithNoActionsExecuter.java:57)
	at org.gradle.api.internal.tasks.execution.SkipOnlyIfTaskExecuter.execute(SkipOnlyIfTaskExecuter.java:74)
	at org.gradle.api.internal.tasks.execution.CatchExceptionTaskExecuter.execute(CatchExceptionTaskExecuter.java:36)
	at org.gradle.api.internal.tasks.execution.EventFiringTaskExecuter$1.executeTask(EventFiringTaskExecuter.java:77)
	at org.gradle.api.internal.tasks.execution.EventFiringTaskExecuter$1.call(EventFiringTaskExecuter.java:55)
	at org.gradle.api.internal.tasks.execution.EventFiringTaskExecuter$1.call(EventFiringTaskExecuter.java:52)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:210)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:205)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:67)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:167)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.call(DefaultBuildOperationRunner.java:54)
	at org.gradle.api.internal.tasks.execution.EventFiringTaskExecuter.execute(EventFiringTaskExecuter.java:52)
	at org.gradle.execution.plan.LocalTaskNodeExecutor.execute(LocalTaskNodeExecutor.java:42)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$InvokeNodeExecutorsAction.execute(DefaultTaskExecutionGraph.java:331)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$InvokeNodeExecutorsAction.execute(DefaultTaskExecutionGraph.java:318)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$BuildOperationAwareExecutionAction.lambda$execute$0(DefaultTaskExecutionGraph.java:314)
	at org.gradle.internal.operations.CurrentBuildOperationRef.with(CurrentBuildOperationRef.java:85)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$BuildOperationAwareExecutionAction.execute(DefaultTaskExecutionGraph.java:314)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph$BuildOperationAwareExecutionAction.execute(DefaultTaskExecutionGraph.java:303)
	at org.gradle.execution.plan.DefaultPlanExecutor$ExecutorWorker.execute(DefaultPlanExecutor.java:459)
	at org.gradle.execution.plan.DefaultPlanExecutor$ExecutorWorker.run(DefaultPlanExecutor.java:376)
	at org.gradle.execution.plan.DefaultPlanExecutor.process(DefaultPlanExecutor.java:111)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph.executeWithServices(DefaultTaskExecutionGraph.java:138)
	at org.gradle.execution.taskgraph.DefaultTaskExecutionGraph.execute(DefaultTaskExecutionGraph.java:123)
	at org.gradle.execution.SelectedTaskExecutionAction.execute(SelectedTaskExecutionAction.java:35)
	at org.gradle.execution.DryRunBuildExecutionAction.execute(DryRunBuildExecutionAction.java:51)
	at org.gradle.execution.BuildOperationFiringBuildWorkerExecutor$ExecuteTasks.call(BuildOperationFiringBuildWorkerExecutor.java:54)
	at org.gradle.execution.BuildOperationFiringBuildWorkerExecutor$ExecuteTasks.call(BuildOperationFiringBuildWorkerExecutor.java:43)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:210)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$CallableBuildOperationWorker.execute(DefaultBuildOperationRunner.java:205)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:67)
	at org.gradle.internal.operations.DefaultBuildOperationRunner$2.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:167)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.execute(DefaultBuildOperationRunner.java:60)
	at org.gradle.internal.operations.DefaultBuildOperationRunner.call(DefaultBuildOperationRunner.java:54)
	at org.gradle.execution.BuildOperationFiringBuildWorkerExecutor.execute(BuildOperationFiringBuildWorkerExecutor.java:40)
	at org.gradle.internal.build.DefaultBuildLifecycleController.lambda$executeTasks$10(DefaultBuildLifecycleController.java:313)
	at org.gradle.internal.model.StateTransitionController.doTransition(StateTransitionController.java:266)
	at org.gradle.internal.model.StateTransitionController.lambda$tryTransition$8(StateTransitionController.java:177)
	at org.gradle.internal.work.DefaultSynchronizer.withLock(DefaultSynchronizer.java:46)
	at org.gradle.internal.model.StateTransitionController.tryTransition(StateTransitionController.java:177)
	at org.gradle.internal.build.DefaultBuildLifecycleController.executeTasks(DefaultBuildLifecycleController.java:304)
	at org.gradle.internal.build.DefaultBuildWorkGraphController$DefaultBuildWorkGraph.runWork(DefaultBuildWorkGraphController.java:220)
	at org.gradle.internal.work.DefaultWorkerLeaseService.withLocks(DefaultWorkerLeaseService.java:263)
	at org.gradle.internal.work.DefaultWorkerLeaseService.runAsWorkerThread(DefaultWorkerLeaseService.java:127)
	at org.gradle.composite.internal.DefaultBuildController.doRun(DefaultBuildController.java:181)
	at org.gradle.composite.internal.DefaultBuildController.access$000(DefaultBuildController.java:50)
	at org.gradle.composite.internal.DefaultBuildController$BuildOpRunnable.lambda$run$0(DefaultBuildController.java:198)
	at org.gradle.internal.operations.CurrentBuildOperationRef.with(CurrentBuildOperationRef.java:85)
	at org.gradle.composite.internal.DefaultBuildController$BuildOpRunnable.run(DefaultBuildController.java:198)
	at org.gradle.internal.concurrent.ExecutorPolicy$CatchAndRecordFailures.onExecute(ExecutorPolicy.java:64)
	at org.gradle.internal.concurrent.AbstractManagedExecutor$1.run(AbstractManagedExecutor.java:48)
Caused by: com.android.ide.common.process.ProcessException: ninja: Entering directory `/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/.cxx/RelWithDebInfo/682p5567/arm64-v8a'
[0/2] Re-checking globbed directories...
[1/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BatchExporter.cpp.o'
[2/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BackgroundRenderer.cpp.o'
[3/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DisplayAppearance.cpp.o'
[4/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ActiveStrokeRenderer.cpp.o'
[5/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingHistory.cpp.o'
[6/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserRenderer.cpp.o'
[7/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingTypes.cpp.o'
[8/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSelection.cpp.o'
[9/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ContinuousDocumentPages.cpp.o'
[10/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o'
[11/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSerialization.cpp.o'
[12/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCrayon.cpp.o'
[13/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCalligraphy.cpp.o'
[14/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRenderer.cpp.o'
[15/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ShapeRecognition.cpp.o'
[16/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineDocument.cpp.o'
[17/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineEraser.cpp.o'
[18/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineSelection.cpp.o'
[19/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngine.cpp.o'
[20/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineRendering.cpp.o'
[21/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineTilePreparation.cpp.o'
[22/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/StrokeSplitter.cpp.o'
[23/26] Building CXX object CMakeFiles/mobileink.dir/document_bridge.cpp.o
[24/26] Building CXX object 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineZoomRendering.cpp.o'
[25/26] Building CXX object CMakeFiles/mobileink.dir/jni_bridge.cpp.o
[26/26] Linking CXX shared library /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/build/intermediates/cxx/RelWithDebInfo/682p5567/obj/arm64-v8a/libmobileink.so
FAILED: /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/build/intermediates/cxx/RelWithDebInfo/682p5567/obj/arm64-v8a/libmobileink.so 
: && /usr/local/lib/android/sdk/ndk/27.1.12297006/toolchains/llvm/prebuilt/linux-x86_64/bin/clang++ --target=aarch64-none-linux-android24 --sysroot=/usr/local/lib/android/sdk/ndk/27.1.12297006/toolchains/llvm/prebuilt/linux-x86_64/sysroot -fPIC -g -DANDROID -fdata-sections -ffunction-sections -funwind-tables -fstack-protector-strong -no-canonical-prefixes -D__BIONIC_NO_PAGE_SIZE_MACRO -D_FORTIFY_SOURCE=2 -Wformat -Werror=format-security  -std=c++17 -frtti -fexceptions -DSK_BUILD_FOR_ANDROID -DON_ANDROID -DONANDROID -O2 -g -DNDEBUG  -Wl,-z,max-page-size=16384 -Wl,--build-id=sha1 -Wl,--no-rosegment -Wl,--no-undefined-version -Wl,--fatal-warnings -Wl,--no-undefined -Qunused-arguments  -Wl,--gc-sections -shared -Wl,-soname,libmobileink.so -o /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/build/intermediates/cxx/RelWithDebInfo/682p5567/obj/arm64-v8a/libmobileink.so 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ActiveStrokeRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BackgroundRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/BatchExporter.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ContinuousDocumentPages.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DisplayAppearance.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingHistory.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSelection.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingSerialization.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/DrawingTypes.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRenderer.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCalligraphy.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/PathRendererCrayon.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/ShapeRecognition.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngine.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineDocument.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineEraser.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineRendering.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineSelection.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineTilePreparation.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/SkiaDrawingEngineZoomRendering.cpp.o' 'CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/StrokeSplitter.cpp.o' CMakeFiles/mobileink.dir/jni_bridge.cpp.o CMakeFiles/mobileink.dir/document_bridge.cpp.o  /home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/libs/android/arm64-v8a/libskia.a  /home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/libs/android/arm64-v8a/libskia.a  -landroid  -llog  -lGLESv2  -lEGL  -ljnigraphics  -latomic -lm && :
ld.lld: error: undefined symbol: Simplify(SkPath const&)
>>> referenced by SkPathOps.h:70 (/home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/cpp/skia/include/pathops/SkPathOps.h:70)
>>>               CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o:(nativedrawing::optimizeNextEraserMask(nativedrawing::EraserMaskOptimizationBatch&))

ld.lld: error: undefined symbol: Op(SkPath const&, SkPath const&, SkPathOp)
>>> referenced by SkPathOps.h:51 (/home/runner/work/NisiBooks/NisiBooks/node_modules/@shopify/react-native-skia/cpp/skia/include/pathops/SkPathOps.h:51)
>>>               CMakeFiles/mobileink.dir/home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/cpp/EraserMaskOptimization.cpp.o:(Op(SkPath const&, SkPath const&, SkPathOp, SkPath*))
clang++: error: linker command failed with exit code 1 (use -v to see invocation)
ninja: build stopped: subcommand failed.

C++ build system [build] failed while executing:
    /usr/local/lib/android/sdk/cmake/3.22.1/bin/ninja \
      -C \
      /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/.cxx/RelWithDebInfo/682p5567/arm64-v8a \
      mobileink
  from /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android
	at com.android.build.gradle.internal.cxx.process.ExecuteProcessKt.execute(ExecuteProcess.kt:288)
	at com.android.build.gradle.internal.cxx.process.ExecuteProcessKt$executeProcess$1.invoke(ExecuteProcess.kt:108)
	at com.android.build.gradle.internal.cxx.process.ExecuteProcessKt$executeProcess$1.invoke(ExecuteProcess.kt:106)
	at com.android.build.gradle.internal.cxx.timing.TimingEnvironmentKt.time(TimingEnvironment.kt:32)
	at com.android.build.gradle.internal.cxx.process.ExecuteProcessKt.executeProcess(ExecuteProcess.kt:106)
	at com.android.build.gradle.internal.cxx.process.ExecuteProcessKt.executeProcess$default(ExecuteProcess.kt:85)
	at com.android.build.gradle.internal.cxx.build.CxxRegularBuilder.executeProcessBatch(CxxRegularBuilder.kt:332)
	at com.android.build.gradle.internal.cxx.build.CxxRegularBuilder.build(CxxRegularBuilder.kt:129)
	at com.android.build.gradle.tasks.ExternalNativeBuildTask.doTaskAction(ExternalNativeBuildTask.kt:72)
	at com.android.build.gradle.internal.tasks.UnsafeOutputsTask$taskAction$$inlined$recordTaskAction$1.invoke(BaseTask.kt:59)
	at com.android.build.gradle.internal.tasks.Blocks.recordSpan(Blocks.java:51)
	at com.android.build.gradle.internal.tasks.UnsafeOutputsTask.taskAction(UnsafeOutputsTask.kt:81)
	at jdk.internal.reflect.GeneratedMethodAccessor472.invoke(Unknown Source)
	at java.base/jdk.internal.reflect.DelegatingMethodAccessorImpl.invoke(DelegatingMethodAccessorImpl.java:43)
	at org.gradle.internal.reflect.JavaMethod.invoke(JavaMethod.java:125)
	... 146 more
Caused by: com.android.ide.common.process.ProcessException: Error while executing process /usr/local/lib/android/sdk/cmake/3.22.1/bin/ninja with arguments {-C /home/runner/work/NisiBooks/NisiBooks/node_modules/@mathnotes/mobile-ink/android/.cxx/RelWithDebInfo/682p5567/arm64-v8a mobileink}
	at com.android.build.gradle.internal.process.GradleProcessResult.buildProcessException(GradleProcessResult.java:73)
	at com.android.build.gradle.internal.process.GradleProcessResult.assertNormalExitValue(GradleProcessResult.java:48)
	at com.android.build.gradle.internal.cxx.process.ExecuteProcessKt.execute(ExecuteProcess.kt:277)
	... 160 more
Caused by: org.gradle.process.internal.ExecException: Process 'command '/usr/local/lib/android/sdk/cmake/3.22.1/bin/ninja'' finished with non-zero exit value 1
	at org.gradle.process.internal.DefaultExecHandle$ExecResultImpl.assertNormalExitValue(DefaultExecHandle.java:442)
	at com.android.build.gradle.internal.process.GradleProcessResult.assertNormalExitValue(GradleProcessResult.java:46)
	... 161 more


Deprecated Gradle features were used in this build, making it incompatible with Gradle 9.0.

You can use '--warning-mode all' to show the individual deprecation warnings and determine if they come from your own scripts or plugins.

For more on this, please refer to https://docs.gradle.org/8.14.3/userguide/command_line_interface.html#sec:command_line_warnings in the Gradle documentation.

BUILD FAILED in 13m 21s
80 actionable tasks: 80 executed
```
