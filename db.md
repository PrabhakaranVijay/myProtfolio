# WiPAT Project Database Schema Documentation

## Table of Contents

1. [Overview](#overview)
2. [User Management & Sessions](#user-management--sessions)
3. [File Management & Document Storage](#file-management--document-storage)
4. [Requirements Management](#requirements-management)
5. [Workflow Management](#workflow-management)
6. [Test Case Management](#test-case-management)
7. [Knowledge Base & Vector Storage](#knowledge-base--vector-storage)
8. [MLflow Integration & Tracking](#mlflow-integration--tracking)
9. [Feedback & Quality Management](#feedback--quality-management)
10. [Output Files & Results](#output-files--results)
11. [System Configuration & Logs](#system-configuration--logs)
12. [Database Features](#database-features)

---

## Overview

This document outlines the comprehensive database schema for the WiPAT (Workflow in Pattern) application, designed to support automotive and enterprise requirements management with AI-powered analysis capabilities.

**Key Features:**

- Multi-user session management with AWS S3 integration
- Document processing and requirements traceability
- Workflow execution tracking
- MLflow integration for LLM performance monitoring
- Vector-based knowledge management
- Comprehensive audit logging

---

## User Management & Sessions

### Users Table

Stores user authentication and account information.

```sql
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(100) UNIQUE NOT NULL,
    account_name VARCHAR(200) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT true
);
```

**Fields:**

- `user_id`: Unique identifier for each user
- `username`: Unique login username
- `account_name`: Organization/company name
- `password_hash`: Encrypted password storage
- `created_at`: Account creation timestamp
- `last_login`: Last successful login time
- `is_active`: Account status flag

### User Sessions Table

Manages active user sessions and S3 folder mappings.

```sql
CREATE TABLE user_sessions (
    session_id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(user_id),
    token VARCHAR(500) UNIQUE NOT NULL,
    s3_folder_path VARCHAR(500) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT true
);
```

**Fields:**

- `session_id`: Unique session identifier
- `user_id`: Reference to user account
- `token`: Session authentication token
- `s3_folder_path`: AWS S3 folder path for user data
- `expires_at`: Session expiration time

---

## File Management & Document Storage

### Uploaded Files Table

Tracks all files uploaded by users to the system.

```sql
CREATE TABLE uploaded_files (
    file_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    original_filename VARCHAR(500) NOT NULL,
    s3_key VARCHAR(1000) NOT NULL,
    file_type VARCHAR(50) NOT NULL,
    file_size BIGINT,
    upload_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processing_status VARCHAR(50) DEFAULT 'uploaded',
    content_extracted BOOLEAN DEFAULT false
);
```

**Processing Status Values:**

- `uploaded`: File successfully uploaded
- `processing`: Currently being processed
- `completed`: Processing finished
- `error`: Processing failed

### Documents Table

Stores processed document content and metadata.

```sql
CREATE TABLE documents (
    document_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_id UUID REFERENCES uploaded_files(file_id),
    session_id UUID REFERENCES user_sessions(session_id),
    document_type VARCHAR(100),
    title TEXT,
    extracted_content TEXT,
    language_detected VARCHAR(10),
    translated_content TEXT,
    processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Document Types:**

- `specification`: Requirements specifications
- `requirement`: Individual requirement documents
- `reference`: Reference documentation

---

## Requirements Management

### Requirements Table

Stores individual requirements extracted from documents.

```sql
CREATE TABLE requirements (
    requirement_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(document_id),
    session_id UUID REFERENCES user_sessions(session_id),
    req_identifier VARCHAR(100),
    requirement_type VARCHAR(50),
    title TEXT,
    description TEXT,
    priority VARCHAR(20),
    status VARCHAR(50) DEFAULT 'active',
    source_row_number INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Requirement Types:**

- `stakeholder`: High-level stakeholder requirements
- `system`: System-level requirements
- `software`: Software-specific requirements

**Priority Levels:**

- `high`: Critical requirements
- `medium`: Important requirements
- `low`: Nice-to-have requirements

### Requirement Relationships Table

Manages traceability between requirements.

```sql
CREATE TABLE requirement_relationships (
    relationship_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_req_id UUID REFERENCES requirements(requirement_id),
    child_req_id UUID REFERENCES requirements(requirement_id),
    relationship_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Relationship Types:**

- `derives_from`: Child requirement derived from parent
- `implements`: Child implements parent requirement
- `validates`: Child validates parent requirement

---

## Workflow Management

### Workflows Table

Defines workflow configurations and routing decisions.

```sql
CREATE TABLE workflows (
    workflow_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    workflow_name VARCHAR(200),
    start_node VARCHAR(100),
    end_node VARCHAR(100),
    workflow_type VARCHAR(100),
    query_text TEXT,
    routing_decision TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Workflow Types:**

- `sdlc_workflow`: Software Development Lifecycle workflow
- `bis_workflow`: Business Intelligence System workflow

### Workflow Executions Table

Tracks workflow execution status and progress.

```sql
CREATE TABLE workflow_executions (
    execution_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workflow_id UUID REFERENCES workflows(workflow_id),
    session_id UUID REFERENCES user_sessions(session_id),
    ticket_id VARCHAR(100),
    status VARCHAR(50),
    current_step VARCHAR(100),
    progress_details JSONB,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    error_message TEXT
);
```

**Execution Status Values:**

- `started`: Workflow execution initiated
- `processing`: Currently processing
- `completed`: Successfully completed
- `error`: Execution failed

---

## Test Case Management

### Test Cases Table

Stores generated test cases from requirements.

```sql
CREATE TABLE test_cases (
    test_case_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    requirement_id UUID REFERENCES requirements(requirement_id),
    session_id UUID REFERENCES user_sessions(session_id),
    test_case_identifier VARCHAR(100),
    test_title TEXT,
    test_description TEXT,
    preconditions TEXT,
    test_steps TEXT,
    expected_results TEXT,
    test_type VARCHAR(50),
    priority VARCHAR(20),
    status VARCHAR(50) DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Test Types:**

- `functional`: Functional testing
- `integration`: Integration testing
- `system`: System-level testing

### Test Scripts Table

Stores executable test scripts generated from test cases.

```sql
CREATE TABLE test_scripts (
    script_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    test_case_id UUID REFERENCES test_cases(test_case_id),
    session_id UUID REFERENCES user_sessions(session_id),
    script_name VARCHAR(200),
    script_content TEXT,
    script_language VARCHAR(50),
    execution_framework VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Script Languages:**

- `python`: Python test scripts
- `java`: Java test scripts
- `selenium`: Selenium WebDriver scripts

---

## Knowledge Base & Vector Storage

### Knowledge Chunks Table

Stores text chunks with vector embeddings for semantic search.

```sql
CREATE TABLE knowledge_chunks (
    chunk_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(document_id),
    session_id UUID REFERENCES user_sessions(session_id),
    chunk_text TEXT NOT NULL,
    chunk_index INTEGER,
    embedding_vector VECTOR(1536),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Features:**

- OpenAI-compatible 1536-dimension embeddings
- JSONB metadata for flexible storage
- Semantic search capabilities

### Knowledge Base Indices Table

Manages knowledge base indices and references.

```sql
CREATE TABLE knowledge_base_indices (
    index_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    index_name VARCHAR(200),
    s3_index_path VARCHAR(1000),
    document_count INTEGER,
    chunk_count INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## MLflow Integration & Tracking

### MLflow Experiments Table

Tracks MLflow experiments for performance monitoring.

```sql
CREATE TABLE mlflow_experiments (
    experiment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    mlflow_experiment_id VARCHAR(100),
    experiment_name VARCHAR(200),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### LLM Metrics Table

Stores detailed LLM call metrics and performance data.

```sql
CREATE TABLE llm_metrics (
    metric_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    mlflow_run_id VARCHAR(100),
    endpoint_name VARCHAR(100),
    model_name VARCHAR(100),
    provider VARCHAR(50),
    purpose_id INTEGER,
    prompt_length INTEGER,
    response_length INTEGER,
    response_time DECIMAL(10,3),
    token_usage JSONB,
    cost_estimate DECIMAL(10,4),
    user_query TEXT,
    model_response TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Providers:**

- `azure`: Azure OpenAI
- `bedrock`: AWS Bedrock

---

## Feedback & Quality Management

### User Feedback Table

Captures user feedback on generated content.

```sql
CREATE TABLE user_feedback (
    feedback_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    content_type VARCHAR(50),
    content_id UUID,
    feedback_type VARCHAR(20),
    feedback_text TEXT,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Feedback Types:**

- `positive`: Positive feedback
- `negative`: Negative feedback
- `suggestion`: Improvement suggestions

### Regeneration Requests Table

Tracks content regeneration requests.

```sql
CREATE TABLE regeneration_requests (
    request_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    content_type VARCHAR(50),
    original_content_id UUID,
    regeneration_reason TEXT,
    new_content_id UUID,
    status VARCHAR(50) DEFAULT 'requested',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Output Files & Results

### Output Files Table

Tracks generated output files and their metadata.

```sql
CREATE TABLE output_files (
    output_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    workflow_execution_id UUID REFERENCES workflow_executions(execution_id),
    file_type VARCHAR(50),
    filename VARCHAR(500),
    s3_key VARCHAR(1000),
    file_size BIGINT,
    content_type VARCHAR(100),
    generation_stage VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Generation Stages:**

- `system_req`: System requirements generation
- `software_req`: Software requirements generation
- `test_cases`: Test case generation
- `test_scripts`: Test script generation

### Downloadable Content Table

Manages downloadable content and consolidated reports.

```sql
CREATE TABLE downloadable_content (
    content_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    content_name VARCHAR(200),
    content_description TEXT,
    file_path VARCHAR(1000),
    content_format VARCHAR(50),
    is_consolidated BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP
);
```

---

## System Configuration & Logs

### LLM Configurations Table

Stores LLM model configurations and parameters.

```sql
CREATE TABLE llm_configurations (
    config_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_name VARCHAR(100),
    provider VARCHAR(50),
    purpose_id INTEGER,
    temperature DECIMAL(3,2),
    max_tokens INTEGER,
    configuration_json JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Audit Logs Table

Comprehensive audit logging for security and compliance.

```sql
CREATE TABLE audit_logs (
    log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES user_sessions(session_id),
    user_id UUID REFERENCES users(user_id),
    action VARCHAR(100),
    resource_type VARCHAR(100),
    resource_id UUID,
    details JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Database Features

### Performance Indices

```sql
-- Core performance indices
CREATE INDEX idx_sessions_token ON user_sessions(token);
CREATE INDEX idx_files_session ON uploaded_files(session_id);
CREATE INDEX idx_requirements_session ON requirements(session_id);
CREATE INDEX idx_workflows_session ON workflows(session_id);
CREATE INDEX idx_mlflow_metrics_session ON llm_metrics(session_id);

-- Vector search index
CREATE INDEX idx_knowledge_chunks_embedding
ON knowledge_chunks USING ivfflat (embedding_vector vector_cosine_ops);
```

### Data Relationships

**Key Relationships:**

- **Session-based isolation**: All user data tied to sessions for security
- **Document traceability**: Files → Documents → Requirements → Test Cases
- **Workflow tracking**: Complete execution history and status monitoring
- **MLflow integration**: Performance metrics linked to user sessions
- **Vector search**: Embeddings for semantic search capabilities

### Storage Distribution

**Database Types:**

- **PostgreSQL**: Structured data, relationships, metadata
- **AWS S3**: File storage, large content, artifacts
- **Vector Database**: Embeddings for knowledge base search
- **MLflow SQLite**: Experiment tracking and metrics

### Scalability Considerations

**Design Features:**

- UUID primary keys for distributed systems
- JSONB fields for flexible metadata storage
- Vector columns for AI/ML workloads
- Partitioning potential on session_id
- Index optimization for common queries

---

## Conclusion

This database schema provides a robust foundation for the WiPAT application, supporting:

✅ **Multi-tenant Architecture** - Session-based data isolation  
✅ **Document Processing Pipeline** - Complete file-to-output tracking  
✅ **Requirements Traceability** - Full requirement lifecycle management  
✅ **AI/ML Integration** - MLflow and vector search support  
✅ **Quality Management** - Feedback and regeneration workflows  
✅ **Audit & Compliance** - Comprehensive logging and tracking  
✅ **Scalability** - Designed for growth and performance

The schema is designed to integrate seamlessly with existing S3 storage while providing the structured data management needed for advanced analytics and reporting.
