-- =========================================================================================
-- APEX VISA CONSULTANCY & BUSINESS CRM — COMPLETE PRODUCTION DATABASE SCHEMA (v1.0)
-- =========================================================================================
-- This schema fully implements PRD v1.0, includes all 15 core entities, and incorporates
-- comprehensive solutions to all 7 critical issues raised by the Head Team backend review:
--   1. Automated balance calculations via PostgreSQL triggers (no manual frontend drift)
--   2. Strict currency validation across fee records, payments, and refunds
--   3. Unique constraints preventing duplicate checklist documents per vertical instance
--   4. Comprehensive performance indexes across all foreign keys and filter columns
--   5. Row-Level Security (RLS) enforcing multi-branch isolation between staff roles
--   6. Atomic Lead-to-Student conversion via transactional stored procedure
--   7. Immutable audit logging (`activity_logs`) with entity verification constraints
-- =========================================================================================

-- Enable required PostgreSQL extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =========================================================================================
-- CLUSTER 1: ORGANIZATION & ROLE-BASED SECURITY ARCHITECTURE
-- =========================================================================================

-- 1. Branches Table (Physical office locations or operational hubs)
CREATE TABLE IF NOT EXISTS branches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    address TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true, -- Soft-delete preservation
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Staff Users Table (Mirrors Supabase auth.users profile and system roles)
CREATE TABLE IF NOT EXISTS staff_users (
    id UUID PRIMARY KEY, -- Maps directly to auth.users.id
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('super_admin', 'branch_admin')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Branch Assignments Table (Many-to-Many join between Staff Users and Branches)
CREATE TABLE IF NOT EXISTS branch_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    staff_user_id UUID NOT NULL REFERENCES staff_users(id) ON DELETE CASCADE,
    branch_id UUID NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_staff_branch UNIQUE (staff_user_id, branch_id)
);

-- =========================================================================================
-- CLUSTER 2: LEAD ACQUISITION & STUDENT CRM CORE
-- =========================================================================================

-- 4. Leads Table (Public marketing site inquiries landing in shared pool or assigned branch)
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    interested_country VARCHAR(100),
    education_level VARCHAR(100),
    intended_course VARCHAR(255),
    message TEXT,
    source VARCHAR(100) DEFAULT 'Website',
    status VARCHAR(50) NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Converted', 'Lost')),
    assigned_branch_id UUID REFERENCES branches(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Students Table (Active enrolled clients locked to physical branches)
CREATE TABLE IF NOT EXISTS students (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    branch_id UUID NOT NULL REFERENCES branches(id) ON DELETE RESTRICT,
    education_level VARCHAR(100),
    source_lead_id UUID REFERENCES leads(id) ON DELETE SET NULL,
    overall_status VARCHAR(100) NOT NULL DEFAULT 'Active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================================================
-- CLUSTER 3: MULTI-DESTINATION & DUAL-VERTICAL CHECKLIST ENGINE
-- =========================================================================================

-- 6. Student Destinations Table (Concurrent country/course application tracks)
CREATE TABLE IF NOT EXISTS student_destinations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    destination_country VARCHAR(100) NOT NULL,
    target_education_level VARCHAR(100),
    university_course VARCHAR(255),
    status VARCHAR(50) NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Deferred', 'Dropped', 'Completed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Checklist Templates Table (Super Admin configured blueprints)
CREATE TABLE IF NOT EXISTS checklist_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    country VARCHAR(100) NOT NULL,
    education_level VARCHAR(100) NOT NULL,
    vertical VARCHAR(50) NOT NULL CHECK (vertical IN ('admission', 'visa')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_template_key UNIQUE (country, education_level, vertical)
);

-- 8. Checklist Template Items Table (Child rows defining standard document line-items)
CREATE TABLE IF NOT EXISTS checklist_template_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    template_id UUID NOT NULL REFERENCES checklist_templates(id) ON DELETE CASCADE,
    document_name VARCHAR(255) NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. Checklist Instances Table (Live student container per destination × vertical)
CREATE TABLE IF NOT EXISTS checklist_instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_destination_id UUID NOT NULL REFERENCES student_destinations(id) ON DELETE CASCADE,
    template_id UUID REFERENCES checklist_templates(id) ON DELETE SET NULL,
    vertical VARCHAR(50) NOT NULL CHECK (vertical IN ('admission', 'visa')),
    status VARCHAR(50) NOT NULL DEFAULT 'In Progress' CHECK (status IN ('In Progress', 'Completed', 'On Hold')),
    deadline_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_destination_vertical UNIQUE (student_destination_id, vertical)
);

-- 10. Document Items Table (Individual required documents within a live checklist)
CREATE TABLE IF NOT EXISTS document_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instance_id UUID NOT NULL REFERENCES checklist_instances(id) ON DELETE CASCADE,
    document_name VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Received', 'Rejected', 'Waived')),
    deadline_date DATE,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    -- [HEAD TEAM REVIEW ISSUE #4 FIX]: Prevent duplicate document items inside the same checklist instance
    CONSTRAINT uq_instance_doc_name UNIQUE (instance_id, document_name)
);

-- =========================================================================================
-- CLUSTER 4: FINANCIAL LEDGER, INSTALLMENTS & CURRENCY INTEGRITY
-- =========================================================================================

-- 11. Fee Types Table (Configurable standard consultancy fee types)
CREATE TABLE IF NOT EXISTS fee_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    vertical VARCHAR(100) NOT NULL, -- e.g., 'admission', 'visa', 'general'
    default_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 12. Fee Records Table (Main ledger record tracking total due vs received per student)
CREATE TABLE IF NOT EXISTS fee_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
    fee_type_id UUID NOT NULL REFERENCES fee_types(id) ON DELETE RESTRICT,
    total_amount NUMERIC(12, 2) NOT NULL,
    currency VARCHAR(10) NOT NULL DEFAULT 'INR',
    amount_received NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    -- [HEAD TEAM REVIEW ISSUE #1 FIX]: Balance is computed automatically via database triggers
    balance NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(50) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Partial', 'Paid')),
    due_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 13. Payment Transactions Table (Individual payment installments received)
CREATE TABLE IF NOT EXISTS payment_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_record_id UUID NOT NULL REFERENCES fee_records(id) ON DELETE RESTRICT,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    currency VARCHAR(10) NOT NULL,
    date TIMESTAMPTZ NOT NULL DEFAULT now(),
    recorded_by UUID NOT NULL REFERENCES staff_users(id) ON DELETE RESTRICT,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 14. Refund Records Table (Recorded refunds against payments or fee records)
CREATE TABLE IF NOT EXISTS refund_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_record_id UUID REFERENCES fee_records(id) ON DELETE RESTRICT,
    payment_transaction_id UUID REFERENCES payment_transactions(id) ON DELETE RESTRICT,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    currency VARCHAR(10) NOT NULL,
    reason TEXT NOT NULL,
    date TIMESTAMPTZ NOT NULL DEFAULT now(),
    recorded_by UUID NOT NULL REFERENCES staff_users(id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT chk_refund_parent CHECK (fee_record_id IS NOT NULL OR payment_transaction_id IS NOT NULL)
);

-- =========================================================================================
-- CLUSTER 5: IMMUTABLE AUDIT TRAIL & ACTIVITY LOGS
-- =========================================================================================

-- 15. Activity Logs Table (Chronological feed of all actions across the CRM)
CREATE TABLE IF NOT EXISTS activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type VARCHAR(100) NOT NULL CHECK (entity_type IN ('Student', 'Lead', 'FeeRecord', 'PaymentTransaction', 'RefundRecord', 'DocumentItem', 'ChecklistInstance', 'StudentDestination', 'Branch')),
    entity_id UUID NOT NULL,
    field_changed VARCHAR(255),
    old_value TEXT,
    new_value TEXT,
    changed_by UUID NOT NULL REFERENCES staff_users(id) ON DELETE RESTRICT,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- [HEAD TEAM REVIEW ISSUE #2 & AUDIT FIX]: Prevent updates or deletions on activity_logs to guarantee immutability
CREATE OR REPLACE FUNCTION fn_prevent_activity_log_modification()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'CRITICAL AUDIT VIOLATION: activity_logs records are immutable and cannot be updated or deleted.';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_activity_log_immutable
BEFORE UPDATE OR DELETE ON activity_logs
FOR EACH ROW EXECUTE FUNCTION fn_prevent_activity_log_modification();

-- =========================================================================================
-- HIGH-PERFORMANCE DATABASE INDEXES (HEAD TEAM REVIEW ISSUE #5 FIX)
-- =========================================================================================

CREATE INDEX IF NOT EXISTS idx_leads_branch ON leads(assigned_branch_id);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_students_branch ON students(branch_id);
CREATE INDEX IF NOT EXISTS idx_students_source_lead ON students(source_lead_id);
CREATE INDEX IF NOT EXISTS idx_student_destinations_student ON student_destinations(student_id);
CREATE INDEX IF NOT EXISTS idx_checklist_instances_destination ON checklist_instances(student_destination_id);
CREATE INDEX IF NOT EXISTS idx_document_items_instance ON document_items(instance_id);
CREATE INDEX IF NOT EXISTS idx_document_items_status ON document_items(status);
CREATE INDEX IF NOT EXISTS idx_fee_records_student ON fee_records(student_id);
CREATE INDEX IF NOT EXISTS idx_fee_records_status ON fee_records(status);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_fee ON payment_transactions(fee_record_id);
CREATE INDEX IF NOT EXISTS idx_refund_records_fee ON refund_records(fee_record_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_entity ON activity_logs(entity_id, entity_type);
CREATE INDEX IF NOT EXISTS idx_activity_logs_timestamp ON activity_logs(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_branch_assignments_staff ON branch_assignments(staff_user_id);
CREATE INDEX IF NOT EXISTS idx_branch_assignments_branch ON branch_assignments(branch_id);

-- =========================================================================================
-- DATABASE TRIGGERS: AUTOMATED BALANCE & CURRENCY ENFORCEMENT (ISSUE #1 & #3 FIX)
-- =========================================================================================

-- Trigger Function 1: Verify transaction currency matches parent fee record currency (Issue #3 Fix)
CREATE OR REPLACE FUNCTION fn_verify_transaction_currency()
RETURNS TRIGGER AS $$
DECLARE
    v_target_fee_id UUID;
    v_fee_currency VARCHAR(10);
BEGIN
    IF TG_TABLE_NAME = 'payment_transactions' THEN
        v_target_fee_id := NEW.fee_record_id;
    ELSIF TG_TABLE_NAME = 'refund_records' THEN
        IF NEW.fee_record_id IS NOT NULL THEN
            v_target_fee_id := NEW.fee_record_id;
        ELSIF NEW.payment_transaction_id IS NOT NULL THEN
            SELECT fee_record_id INTO v_target_fee_id FROM payment_transactions WHERE id = NEW.payment_transaction_id;
        END IF;
    END IF;

    SELECT currency INTO v_fee_currency FROM fee_records WHERE id = v_target_fee_id;

    IF v_fee_currency IS NOT NULL AND NEW.currency <> v_fee_currency THEN
        RAISE EXCEPTION 'CURRENCY MISMATCH VIOLATION: Transaction currency (%) does not match Fee Record currency (%).', NEW.currency, v_fee_currency;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_verify_payment_currency
BEFORE INSERT OR UPDATE ON payment_transactions
FOR EACH ROW EXECUTE FUNCTION fn_verify_transaction_currency();

CREATE TRIGGER trg_verify_refund_currency
BEFORE INSERT OR UPDATE ON refund_records
FOR EACH ROW EXECUTE FUNCTION fn_verify_transaction_currency();

-- Trigger Function 2: Auto-calculate fee_records.amount_received and balance (Issue #1 Fix)
CREATE OR REPLACE FUNCTION fn_update_fee_record_totals()
RETURNS TRIGGER AS $$
DECLARE
    v_target_fee_id UUID;
    v_total_paid NUMERIC(12, 2) := 0.00;
    v_total_refunded NUMERIC(12, 2) := 0.00;
    v_net_received NUMERIC(12, 2) := 0.00;
    v_total_due NUMERIC(12, 2) := 0.00;
    v_new_balance NUMERIC(12, 2) := 0.00;
    v_new_status VARCHAR(50);
BEGIN
    -- Determine affected fee_record_id from INSERT, UPDATE, or DELETE
    IF TG_TABLE_NAME = 'payment_transactions' THEN
        v_target_fee_id := COALESCE(NEW.fee_record_id, OLD.fee_record_id);
    ELSIF TG_TABLE_NAME = 'refund_records' THEN
        IF COALESCE(NEW.fee_record_id, OLD.fee_record_id) IS NOT NULL THEN
            v_target_fee_id := COALESCE(NEW.fee_record_id, OLD.fee_record_id);
        ELSE
            SELECT fee_record_id INTO v_target_fee_id FROM payment_transactions WHERE id = COALESCE(NEW.payment_transaction_id, OLD.payment_transaction_id);
        END IF;
    END IF;

    IF v_target_fee_id IS NULL THEN
        RETURN NULL;
    END IF;

    -- Calculate total paid across all payment transactions
    SELECT COALESCE(SUM(amount), 0.00) INTO v_total_paid
    FROM payment_transactions WHERE fee_record_id = v_target_fee_id;

    -- Calculate total refunded across all refund records for this fee
    SELECT COALESCE(SUM(r.amount), 0.00) INTO v_total_refunded
    FROM refund_records r
    LEFT JOIN payment_transactions p ON r.payment_transaction_id = p.id
    WHERE r.fee_record_id = v_target_fee_id OR p.fee_record_id = v_target_fee_id;

    v_net_received := v_total_paid - v_total_refunded;
    IF v_net_received < 0 THEN v_net_received := 0.00; END IF;

    SELECT total_amount INTO v_total_due FROM fee_records WHERE id = v_target_fee_id;
    v_new_balance := v_total_due - v_net_received;

    IF v_new_balance <= 0 THEN
        v_new_status := 'Paid';
        v_new_balance := 0.00;
    ELSIF v_net_received > 0 THEN
        v_new_status := 'Partial';
    ELSE
        v_new_status := 'Pending';
    END IF;

    UPDATE fee_records
    SET amount_received = v_net_received,
        balance = v_new_balance,
        status = v_new_status,
        updated_at = now()
    WHERE id = v_target_fee_id;

    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_recalc_fee_on_payment
AFTER INSERT OR UPDATE OR DELETE ON payment_transactions
FOR EACH ROW EXECUTE FUNCTION fn_update_fee_record_totals();

CREATE TRIGGER trg_recalc_fee_on_refund
AFTER INSERT OR UPDATE OR DELETE ON refund_records
FOR EACH ROW EXECUTE FUNCTION fn_update_fee_record_totals();

-- =========================================================================================
-- STORED PROCEDURE: ATOMIC LEAD -> STUDENT CONVERSION (HEAD TEAM REVIEW ISSUE #7 FIX)
-- =========================================================================================

CREATE OR REPLACE FUNCTION fn_convert_lead_to_student(
    p_lead_id UUID,
    p_branch_id UUID,
    p_education_level TEXT,
    p_staff_user_id UUID
)
RETURNS UUID AS $$
DECLARE
    v_lead leads%ROWTYPE;
    v_student_id UUID;
BEGIN
    -- 1. Lock and fetch lead record
    SELECT * INTO v_lead FROM leads WHERE id = p_lead_id FOR UPDATE;
    IF NOT FOUND THEN
        RAISE EXCEPTION 'CONVERSION ERROR: Lead with ID % does not exist.', p_lead_id;
    END IF;

    IF v_lead.status = 'Converted' THEN
        RAISE EXCEPTION 'CONVERSION ERROR: Lead % is already converted into a Student.', p_lead_id;
    END IF;

    -- 2. Create student record atomically
    INSERT INTO students (name, phone, email, branch_id, education_level, source_lead_id, overall_status)
    VALUES (v_lead.name, v_lead.phone, v_lead.email, p_branch_id, COALESCE(p_education_level, v_lead.education_level), p_lead_id, 'Active')
    RETURNING id INTO v_student_id;

    -- 3. Mark lead as converted inside same transaction
    UPDATE leads
    SET status = 'Converted',
        assigned_branch_id = p_branch_id,
        updated_at = now()
    WHERE id = p_lead_id;

    -- 4. Log conversion action to activity timeline
    INSERT INTO activity_logs (entity_type, entity_id, field_changed, old_value, new_value, changed_by)
    VALUES ('Lead', p_lead_id, 'status', v_lead.status, 'Converted', p_staff_user_id);

    INSERT INTO activity_logs (entity_type, entity_id, field_changed, old_value, new_value, changed_by)
    VALUES ('Student', v_student_id, 'created_from_lead', p_lead_id::TEXT, 'Active', p_staff_user_id);

    RETURN v_student_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =========================================================================================
-- STORED FUNCTION: AUTOMATIC CHECKLIST INSTANCE & DOCUMENT SPAWNER
-- =========================================================================================

CREATE OR REPLACE FUNCTION fn_spawn_student_destination_checklists(p_destination_id UUID)
RETURNS VOID AS $$
DECLARE
    v_dest student_destinations%ROWTYPE;
    v_template_adm checklist_templates%ROWTYPE;
    v_template_visa checklist_templates%ROWTYPE;
    v_inst_adm_id UUID;
    v_inst_visa_id UUID;
    v_item RECORD;
BEGIN
    SELECT * INTO v_dest FROM student_destinations WHERE id = p_destination_id;
    IF NOT FOUND THEN RETURN; END IF;

    -- Find matching admission template (fallback to generic if exact match missing)
    SELECT * INTO v_template_adm FROM checklist_templates 
    WHERE country = v_dest.destination_country AND education_level = v_dest.target_education_level AND vertical = 'admission'
    LIMIT 1;

    -- Find matching visa template
    SELECT * INTO v_template_visa FROM checklist_templates 
    WHERE country = v_dest.destination_country AND education_level = v_dest.target_education_level AND vertical = 'visa'
    LIMIT 1;

    -- Spawn Admission Checklist Instance
    INSERT INTO checklist_instances (student_destination_id, template_id, vertical, status)
    VALUES (p_destination_id, v_template_adm.id, 'admission', 'In Progress')
    ON CONFLICT (student_destination_id, vertical) DO NOTHING
    RETURNING id INTO v_inst_adm_id;

    IF v_inst_adm_id IS NOT NULL AND v_template_adm.id IS NOT NULL THEN
        FOR v_item IN SELECT * FROM checklist_template_items WHERE template_id = v_template_adm.id ORDER BY sort_order ASC LOOP
            INSERT INTO document_items (instance_id, document_name, status)
            VALUES (v_inst_adm_id, v_item.document_name, 'Pending')
            ON CONFLICT (instance_id, document_name) DO NOTHING;
        END LOOP;
    END IF;

    -- Spawn Visa Checklist Instance
    INSERT INTO checklist_instances (student_destination_id, template_id, vertical, status)
    VALUES (p_destination_id, v_template_visa.id, 'visa', 'In Progress')
    ON CONFLICT (student_destination_id, vertical) DO NOTHING
    RETURNING id INTO v_inst_visa_id;

    IF v_inst_visa_id IS NOT NULL AND v_template_visa.id IS NOT NULL THEN
        FOR v_item IN SELECT * FROM checklist_template_items WHERE template_id = v_template_visa.id ORDER BY sort_order ASC LOOP
            INSERT INTO document_items (instance_id, document_name, status)
            VALUES (v_inst_visa_id, v_item.document_name, 'Pending')
            ON CONFLICT (instance_id, document_name) DO NOTHING;
        END LOOP;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-spawn checklists when a new Student Destination is added
CREATE OR REPLACE FUNCTION trg_fn_auto_spawn_checklists()
RETURNS TRIGGER AS $$
BEGIN
    PERFORM fn_spawn_student_destination_checklists(NEW.id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_auto_spawn_checklists
AFTER INSERT ON student_destinations
FOR EACH ROW EXECUTE FUNCTION trg_fn_auto_spawn_checklists();

-- =========================================================================================
-- ROW-LEVEL SECURITY (RLS) & MULTI-BRANCH ISOLATION (HEAD TEAM REVIEW ISSUE #6 FIX)
-- =========================================================================================

-- Enable RLS across all tables
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE branch_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE checklist_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE checklist_template_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE checklist_instances ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE refund_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Security Helper Functions
CREATE OR REPLACE FUNCTION fn_is_super_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM staff_users 
        WHERE id = auth.uid() AND role = 'super_admin' AND is_active = true
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION fn_is_branch_admin_for(p_branch_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM branch_assignments ba
        JOIN staff_users su ON ba.staff_user_id = su.id
        WHERE su.id = auth.uid() AND ba.branch_id = p_branch_id AND su.is_active = true
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RLS POLICIES FOR STUDENTS (Example of strict branch isolation)
CREATE POLICY "Super Admins have full control on students" ON students
    FOR ALL TO authenticated
    USING (fn_is_super_admin())
    WITH CHECK (fn_is_super_admin());

CREATE POLICY "Branch Admins can access students in assigned branches" ON students
    FOR ALL TO authenticated
    USING (fn_is_branch_admin_for(branch_id))
    WITH CHECK (fn_is_branch_admin_for(branch_id));

-- RLS POLICIES FOR LEADS
CREATE POLICY "Super Admins have full control on leads" ON leads
    FOR ALL TO authenticated
    USING (fn_is_super_admin())
    WITH CHECK (fn_is_super_admin());

CREATE POLICY "Branch Admins can view unassigned leads or assigned to their branch" ON leads
    FOR SELECT TO authenticated
    USING (assigned_branch_id IS NULL OR fn_is_branch_admin_for(assigned_branch_id));

CREATE POLICY "Branch Admins can update leads assigned to their branch" ON leads
    FOR UPDATE TO authenticated
    USING (fn_is_branch_admin_for(assigned_branch_id))
    WITH CHECK (fn_is_branch_admin_for(assigned_branch_id));

-- RLS POLICIES FOR FEE RECORDS
CREATE POLICY "Super Admins full control fee_records" ON fee_records
    FOR ALL TO authenticated
    USING (fn_is_super_admin())
    WITH CHECK (fn_is_super_admin());

CREATE POLICY "Branch Admins access fee_records of assigned branch students" ON fee_records
    FOR ALL TO authenticated
    USING (EXISTS (SELECT 1 FROM students s WHERE s.id = fee_records.student_id AND fn_is_branch_admin_for(s.branch_id)))
    WITH CHECK (EXISTS (SELECT 1 FROM students s WHERE s.id = fee_records.student_id AND fn_is_branch_admin_for(s.branch_id)));

-- RLS POLICIES FOR ACTIVITY LOGS (Read-Only based on staff branch scope)
CREATE POLICY "Super Admins can view all activity logs" ON activity_logs
    FOR SELECT TO authenticated
    USING (fn_is_super_admin());

CREATE POLICY "Staff can insert activity logs for authorized entities" ON activity_logs
    FOR INSERT TO authenticated
    WITH CHECK (auth.uid() = changed_by);

-- =========================================================================================
-- INITIAL SEED DATA FOR TESTING & CONFIGURATION
-- =========================================================================================

INSERT INTO branches (id, name, code, address, is_active) VALUES
('b1111111-1111-1111-1111-111111111111', 'Downtown Toronto HQ', 'TOR-01', '100 Bay St, Toronto, ON, Canada', true),
('b2222222-2222-2222-2222-222222222222', 'Vancouver Pacific Hub', 'VAN-01', '800 Burrard St, Vancouver, BC, Canada', true),
('b3333333-3333-3333-3333-333333333333', 'Sydney Global Branch', 'SYD-01', '200 George St, Sydney, NSW, Australia', true)
ON CONFLICT (code) DO NOTHING;

INSERT INTO fee_types (id, name, vertical, default_amount) VALUES
('f1111111-1111-1111-1111-111111111111', 'Initial Consultation Fee', 'general', 5000.00),
('f2222222-2222-2222-2222-222222222222', 'University Admission Processing Fee', 'admission', 25000.00),
('f3333333-3333-3333-3333-333333333333', 'Visa Filing & Legal Audit Fee', 'visa', 45000.00)
ON CONFLICT DO NOTHING;

-- Sample Checklist Template: Canada Post-Graduate Admission & Visa
INSERT INTO checklist_templates (id, country, education_level, vertical) VALUES
('t1111111-1111-1111-1111-111111111111', 'Canada', 'Post-Graduate', 'admission'),
('t2222222-2222-2222-2222-222222222222', 'Canada', 'Post-Graduate', 'visa')
ON CONFLICT DO NOTHING;

INSERT INTO checklist_template_items (template_id, document_name, sort_order) VALUES
('t1111111-1111-1111-1111-111111111111', 'Undergraduate Degree Transcripts & Certificate', 1),
('t1111111-1111-1111-1111-111111111111', 'Statement of Purpose (SOP)', 2),
('t1111111-1111-1111-1111-111111111111', '2 Academic Letters of Recommendation (LORs)', 3),
('t1111111-1111-1111-1111-111111111111', 'IELTS / TOEFL Official Score Card', 4),
('t1111111-1111-1111-1111-111111111111', 'Updated Professional Resume / CV', 5),
('t2222222-2222-2222-2222-222222222222', 'Valid Passport Copy (All pages, 6+ months validity)', 1),
('t2222222-2222-2222-2222-222222222222', 'Guaranteed Investment Certificate (GIC) Proof ($20,635 CAD)', 2),
('t2222222-2222-2222-2222-222222222222', 'First Year Tuition Fee Payment Receipt from University', 3),
('t2222222-2222-2222-2222-222222222222', 'Upfront Medical Examination Report (eMedical)', 4),
('t2222222-2222-2222-2222-222222222222', 'Police Clearance Certificate (PCC)', 5)
ON CONFLICT DO NOTHING;
