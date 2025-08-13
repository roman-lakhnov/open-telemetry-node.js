/*instrumentation.ts*/
import { NodeSDK } from '@opentelemetry/sdk-node'
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node'
import {
	PeriodicExportingMetricReader,
	ConsoleMetricExporter
} from '@opentelemetry/sdk-metrics'
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-grpc'

const sdk = new NodeSDK({
	traceExporter: new OTLPTraceExporter({
		url: 'http://localhost:4317' // OTLP gRPC endpoint Jaeger
	}),
	metricReader: new PeriodicExportingMetricReader({
		exporter: new ConsoleMetricExporter()
	}),
	instrumentations: [getNodeAutoInstrumentations()]
})

sdk.start()
